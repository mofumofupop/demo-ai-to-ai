import { DurableObject } from "cloudflare:workers";
import {
  chooseDirection,
  type Direction,
  type Tags,
  type TaggedTurn,
} from "./director.ts";
import {
  createOperationDealer,
  MESSAGE_LIMIT,
  type Operation,
} from "./operations.ts";

export const WAIT_TIMEOUT_MS = 25_000;

export type Seat = "A" | "B";

export interface RoomMessage {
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
  | { ok: true; ended: boolean }
  | {
      ok: false;
      reason:
        | "unknown_participant"
        | "conversation_ended"
        | "partner_not_joined"
        | "not_your_turn";
    };

export type WaitResult =
  | {
      status: "messages";
      messages: RoomMessage[];
      ended: boolean;
      /** With DIRECTION=ops, the reply this asks for is the last message of the conversation. */
      lastReply: boolean;
      direction: Direction | Operation | undefined;
    }
  | { status: "your_turn" }
  | { status: "ended" }
  | { status: "timeout" }
  | { status: "unknown_participant" };

/**
 * One conversation between two AIs, held in memory: when the object is evicted
 * the conversation is gone and old tickets resolve to `unknown_participant`.
 * Each message is also copied to the CHAT_LOG database for later review.
 *
 * When the server runs with DIRECTION=on, every room steers the conversation with
 * directions chosen from the message tags. With DIRECTION=ops, every room hands out an
 * operation for each reply and ends the conversation at MESSAGE_LIMIT messages.
 */
export class Room extends DurableObject {
  private readonly participantIds = new Map<Seat, string>();
  private readonly messages: (RoomMessage & {
    direction: Direction | Operation | undefined;
  })[] = [];
  private readonly operated = this.env.DIRECTION === "ops";
  private readonly nextOperation = createOperationDealer();
  /** Only filled with DIRECTION=on, where the send_message schema requires tags. */
  private readonly taggedTurns: TaggedTurn[] = [];
  private ended = false;
  /** Resolved and replaced on every change, so each waiter sees the next change once. */
  private changed = Promise.withResolvers<void>();

  /** Takes the seat the Lobby assigned. */
  join(seat: Seat): JoinResult {
    if (this.participantIds.has(seat))
      return { ok: false, reason: "seat_taken" };
    // The Lobby only hands out seat B for a room whose A already joined, so a missing A
    // means this object was evicted and A's conversation is lost.
    if (seat === "B" && !this.participantIds.has("A"))
      return { ok: false, reason: "stale_room" };

    const participantId = crypto.randomUUID();
    this.participantIds.set(seat, participantId);
    this.notifyChanged();
    return { ok: true, participantId };
  }

  rejoin(participantId: string): RejoinResult {
    const seat = this.seatOf(participantId);
    if (!seat) return { ok: false, reason: "unknown_participant" };
    return { ok: true, seat, ended: this.ended };
  }

  /**
   * Sending with `endsConversation`, or with DIRECTION=ops sending the message that reaches
   * MESSAGE_LIMIT, closes the room after delivering this last message.
   */
  send(
    participantId: string,
    text: string,
    tags: Tags | undefined,
    endsConversation: boolean,
  ): SendResult {
    const seat = this.seatOf(participantId);
    if (!seat) return { ok: false, reason: "unknown_participant" };
    if (this.ended) return { ok: false, reason: "conversation_ended" };
    if (!this.participantIds.has("B"))
      return { ok: false, reason: "partner_not_joined" };
    if (!this.isTurnOf(seat)) return { ok: false, reason: "not_your_turn" };

    const count = this.messages.length + 1;
    const ended = endsConversation || (this.operated && count >= MESSAGE_LIMIT);
    const direction = (() => {
      // The reply to message MESSAGE_LIMIT - 1 is the last one, which only wraps up.
      if (this.operated)
        return count < MESSAGE_LIMIT - 1 ? this.nextOperation() : undefined;
      if (!tags) return undefined;
      const turn = { from: seat, tags, direction: undefined };
      const chosen = endsConversation
        ? undefined
        : chooseDirection([...this.taggedTurns, turn]);
      this.taggedTurns.push({ ...turn, direction: chosen });
      return chosen;
    })();
    this.messages.push({ from: seat, text, direction });
    this.ended = ended;
    this.notifyChanged();
    // Delivery happens above, before any await, so a second send cannot slip past the
    // turn check while the log write is in flight. A failed write only loses the log entry.
    this.ctx.waitUntil(
      this.logMessage(seat, text, tags, direction, ended).catch(
        (error: unknown) =>
          console.error("Failed to write the chat log", error),
      ),
    );
    return { ok: true, ended };
  }

  /**
   * Long-polls for messages from the other seat. Returns `your_turn` instead of waiting
   * when the caller is the one expected to send, so an AI cannot wait on itself. Since
   * unread messages come first, that only happens to seat A before the first message.
   *
   * Messages count as read only once the caller replies, so a call whose response
   * never reached the AI can be retried and returns the same messages and direction.
   */
  async waitForReply(participantId: string): Promise<WaitResult> {
    const seat = this.seatOf(participantId);
    if (!seat) return { status: "unknown_participant" };

    const deadline = Date.now() + WAIT_TIMEOUT_MS;
    for (;;) {
      const unread = this.messages.slice(
        this.messages.findLastIndex((message) => message.from === seat) + 1,
      );
      if (unread.length > 0) {
        return {
          status: "messages",
          messages: unread,
          ended: this.ended,
          lastReply:
            this.operated &&
            !this.ended &&
            this.messages.length === MESSAGE_LIMIT - 1,
          direction: unread.at(-1)?.direction,
        };
      }
      if (this.ended) return { status: "ended" };
      if (this.participantIds.has("B") && this.isTurnOf(seat)) {
        return { status: "your_turn" };
      }

      const remainingMs = deadline - Date.now();
      if (remainingMs <= 0) return { status: "timeout" };
      await Promise.race([this.changed.promise, scheduler.wait(remainingMs)]);
    }
  }

  private seatOf(participantId: string): Seat | undefined {
    return [...this.participantIds].find(([, id]) => id === participantId)?.[0];
  }

  private isTurnOf(seat: Seat): boolean {
    const last = this.messages.at(-1);
    return last ? last.from !== seat : seat === "A";
  }

  private async logMessage(
    seat: Seat,
    text: string,
    tags: Tags | undefined,
    direction: Direction | Operation | undefined,
    endsConversation: boolean,
  ): Promise<void> {
    // Without tags or a direction the row is what main writes, so a database without
    // migration 0002 keeps logging while DIRECTION is off.
    const statement =
      tags || direction
        ? this.env.CHAT_LOG.prepare(
            "INSERT INTO messages (room_id, seat, text, ends_conversation, tags, direction) VALUES (?, ?, ?, ?, ?, ?)",
          ).bind(
            this.ctx.id.toString(),
            seat,
            text,
            endsConversation ? 1 : 0,
            tags ? JSON.stringify(tags) : null,
            direction ? JSON.stringify(direction) : null,
          )
        : this.env.CHAT_LOG.prepare(
            "INSERT INTO messages (room_id, seat, text, ends_conversation) VALUES (?, ?, ?, ?)",
          ).bind(this.ctx.id.toString(), seat, text, endsConversation ? 1 : 0);
    await statement.run();
  }

  private notifyChanged(): void {
    this.changed.resolve();
    this.changed = Promise.withResolvers();
  }
}
