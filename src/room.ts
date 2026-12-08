import { DurableObject } from "cloudflare:workers";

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
	| { ok: true; participantId: string }
	| { ok: false; reason: "seat_taken" | "stale_room" };

export type RejoinResult =
	| { ok: true; seat: Seat; ended: boolean }
	| { ok: false; reason: "unknown_participant" };

export type SendResult =
	| { ok: true; turnsUsed: number; ended: boolean }
	| {
			ok: false;
			reason: "unknown_participant" | "conversation_ended" | "partner_not_joined" | "not_your_turn";
	  };

export type WaitResult =
	| { status: "messages"; messages: RoomMessage[]; ended: boolean }
	| { status: "your_turn"; firstMessage: boolean }
	| { status: "ended" }
	| { status: "timeout" }
	| { status: "unknown_participant" };

/**
 * One conversation between two AIs, held in memory only: when the object is evicted
 * the conversation is gone and old tickets resolve to `unknown_participant`.
 */
export class Room extends DurableObject {
	private readonly participantIds = new Map<Seat, string>();
	private readonly readSeq = new Map<Seat, number>([
		["A", 0],
		["B", 0],
	]);
	private readonly messages: RoomMessage[] = [];
	private readonly waiters = new Set<() => void>();

	/** Takes the seat the Lobby assigned. */
	join(seat: Seat): JoinResult {
		if (this.participantIds.has(seat)) return { ok: false, reason: "seat_taken" };
		// The Lobby only hands out seat B for a room whose A already joined, so a missing A
		// means this object was evicted and A's conversation is lost.
		if (seat === "B" && !this.participantIds.has("A")) return { ok: false, reason: "stale_room" };

		const participantId = crypto.randomUUID();
		this.participantIds.set(seat, participantId);
		this.wakeWaiters();
		return { ok: true, participantId };
	}

	rejoin(participantId: string): RejoinResult {
		const seat = this.seatOf(participantId);
		if (!seat) return { ok: false, reason: "unknown_participant" };
		return { ok: true, seat, ended: this.isEnded() };
	}

	send(participantId: string, text: string): SendResult {
		const seat = this.seatOf(participantId);
		if (!seat) return { ok: false, reason: "unknown_participant" };
		if (this.isEnded()) return { ok: false, reason: "conversation_ended" };
		if (!this.participantIds.has("B")) return { ok: false, reason: "partner_not_joined" };
		if (!this.isTurnOf(seat)) return { ok: false, reason: "not_your_turn" };

		this.messages.push({ seq: this.messages.length + 1, from: seat, text });
		this.wakeWaiters();
		return { ok: true, turnsUsed: Math.ceil(this.messages.length / 2), ended: this.isEnded() };
	}

	/**
	 * Long-polls for messages from the other seat. Returns `your_turn` instead of waiting
	 * when the caller is the one expected to send, so an AI cannot wait on itself.
	 */
	async waitForReply(participantId: string): Promise<WaitResult> {
		const seat = this.seatOf(participantId);
		if (!seat) return { status: "unknown_participant" };

		const deadline = Date.now() + WAIT_TIMEOUT_MS;
		for (;;) {
			const unread = this.messages.filter(
				(message) => message.from !== seat && message.seq > this.readSeq.get(seat)!,
			);
			if (unread.length > 0) {
				this.readSeq.set(seat, unread[unread.length - 1]!.seq);
				return { status: "messages", messages: unread, ended: this.isEnded() };
			}
			if (this.isEnded()) return { status: "ended" };
			if (this.participantIds.has("B") && this.isTurnOf(seat)) {
				return { status: "your_turn", firstMessage: this.messages.length === 0 };
			}

			const remainingMs = deadline - Date.now();
			if (remainingMs <= 0) return { status: "timeout" };
			await this.sleepUntilWokenOr(remainingMs);
		}
	}

	private seatOf(participantId: string): Seat | undefined {
		for (const [seat, id] of this.participantIds) {
			if (id === participantId) return seat;
		}
		return undefined;
	}

	private isTurnOf(seat: Seat): boolean {
		const last = this.messages.at(-1);
		return last ? last.from !== seat : seat === "A";
	}

	private isEnded(): boolean {
		return this.messages.length >= MAX_TURNS * 2;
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
