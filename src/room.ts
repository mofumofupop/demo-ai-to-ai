import { DurableObject } from "cloudflare:workers";

export const MAX_PARTICIPANTS = 2;
/** One turn is one message from each side, so the room closes after `MAX_TURNS * 2` messages. */
export const MAX_TURNS = 3;
export const WAIT_TIMEOUT_MS = 25_000;

export type Seat = "A" | "B";

export interface RoomMessage {
	seq: number;
	from: Seat;
	text: string;
}

export type JoinResult =
	| { ok: true; participantId: string; seat: Seat; rejoined: boolean }
	| { ok: false; reason: "room_full" };

export type SendResult =
	| { ok: true; turnsUsed: number; ended: boolean }
	| { ok: false; reason: "unknown_participant" | "conversation_ended" | "not_your_turn" };

export type WaitResult =
	| { status: "messages"; messages: RoomMessage[]; ended: boolean }
	| { status: "ended" }
	| { status: "timeout" }
	| { status: "unknown_participant" };

interface ParticipantRow extends Record<string, SqlStorageValue> {
	id: string;
	seat: Seat;
	read_seq: number;
}

type MessageRow = RoomMessage & Record<string, SqlStorageValue>;

/**
 * One conversation between two AIs. The Worker routes `/mcp/<token>` here with `getByName(token)`,
 * so the URL token alone decides which room a client lands in.
 */
export class Room extends DurableObject {
	private readonly waiters = new Set<() => void>();

	constructor(ctx: DurableObjectState, env: Cloudflare.Env) {
		super(ctx, env);
		ctx.storage.sql.exec(`
			CREATE TABLE IF NOT EXISTS participants (
				id TEXT PRIMARY KEY,
				seat TEXT NOT NULL UNIQUE,
				read_seq INTEGER NOT NULL DEFAULT 0
			);
			CREATE TABLE IF NOT EXISTS messages (
				seq INTEGER PRIMARY KEY AUTOINCREMENT,
				"from" TEXT NOT NULL,
				text TEXT NOT NULL
			);
		`);
	}

	join(existingParticipantId?: string): JoinResult {
		if (existingParticipantId) {
			const existing = this.findParticipant(existingParticipantId);
			if (existing) {
				return { ok: true, participantId: existing.id, seat: existing.seat, rejoined: true };
			}
		}
		const takenSeats = this.ctx.storage.sql
			.exec<{ seat: Seat }>("SELECT seat FROM participants")
			.toArray()
			.map((row) => row.seat);
		if (takenSeats.length >= MAX_PARTICIPANTS) {
			return { ok: false, reason: "room_full" };
		}
		const seat: Seat = takenSeats.includes("A") ? "B" : "A";
		const participantId = crypto.randomUUID();
		this.ctx.storage.sql.exec(
			"INSERT INTO participants (id, seat) VALUES (?, ?)",
			participantId,
			seat,
		);
		return { ok: true, participantId, seat, rejoined: false };
	}

	send(participantId: string, text: string): SendResult {
		const sender = this.findParticipant(participantId);
		if (!sender) return { ok: false, reason: "unknown_participant" };
		if (this.isEnded()) return { ok: false, reason: "conversation_ended" };
		const last = this.ctx.storage.sql
			.exec<MessageRow>('SELECT seq, "from", text FROM messages ORDER BY seq DESC LIMIT 1')
			.toArray()[0];
		if (last?.from === sender.seat) return { ok: false, reason: "not_your_turn" };

		this.ctx.storage.sql.exec(
			'INSERT INTO messages ("from", text) VALUES (?, ?)',
			sender.seat,
			text,
		);
		this.wakeWaiters();
		const messageCount = this.messageCount();
		return { ok: true, turnsUsed: Math.ceil(messageCount / 2), ended: this.isEnded() };
	}

	/**
	 * Long-polls for messages from the other seat. Resolves early when `send` wakes it,
	 * and with `timeout` after `WAIT_TIMEOUT_MS` so the client can call again.
	 */
	async waitForReply(participantId: string): Promise<WaitResult> {
		const deadline = Date.now() + WAIT_TIMEOUT_MS;
		for (;;) {
			const reader = this.findParticipant(participantId);
			if (!reader) return { status: "unknown_participant" };

			const unread = this.ctx.storage.sql
				.exec<MessageRow>(
					'SELECT seq, "from", text FROM messages WHERE seq > ? AND "from" != ? ORDER BY seq',
					reader.read_seq,
					reader.seat,
				)
				.toArray();
			if (unread.length > 0) {
				const lastSeq = unread[unread.length - 1]!.seq;
				this.ctx.storage.sql.exec(
					"UPDATE participants SET read_seq = ? WHERE id = ?",
					lastSeq,
					reader.id,
				);
				return {
					status: "messages",
					messages: unread.map(({ seq, from, text }) => ({ seq, from, text })),
					ended: this.isEnded(),
				};
			}
			if (this.isEnded()) return { status: "ended" };

			const remainingMs = deadline - Date.now();
			if (remainingMs <= 0) return { status: "timeout" };
			await this.sleepUntilWokenOr(remainingMs);
		}
	}

	private findParticipant(participantId: string): ParticipantRow | undefined {
		return this.ctx.storage.sql
			.exec<ParticipantRow>(
				"SELECT id, seat, read_seq FROM participants WHERE id = ?",
				participantId,
			)
			.toArray()[0];
	}

	private messageCount(): number {
		return this.ctx.storage.sql.exec<{ n: number }>("SELECT COUNT(*) AS n FROM messages").one().n;
	}

	private isEnded(): boolean {
		return this.messageCount() >= MAX_TURNS * 2;
	}

	private sleepUntilWokenOr(timeoutMs: number): Promise<void> {
		return new Promise((resolve) => {
			const wake = () => {
				clearTimeout(timer);
				this.waiters.delete(wake);
				resolve();
			};
			const timer = setTimeout(wake, timeoutMs);
			this.waiters.add(wake);
		});
	}

	private wakeWaiters(): void {
		for (const wake of this.waiters) wake();
	}
}
