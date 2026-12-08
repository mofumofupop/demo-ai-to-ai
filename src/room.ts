import { DurableObject } from "cloudflare:workers";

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
  | { ok: true }
  | {
      ok: false;
      reason:
        | "unknown_participant"
        | "conversation_ended"
        | "partner_not_joined"
        | "not_your_turn";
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
  private readonly readCount = new Map<Seat, number>([
    ["A", 0],
    ["B", 0],
  ]);
  private readonly messages: RoomMessage[] = [];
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

  /** Sending with `endsConversation` closes the room after delivering this last message. */
  send(
    participantId: string,
    text: string,
    endsConversation: boolean,
  ): SendResult {
    const seat = this.seatOf(participantId);
    if (!seat) return { ok: false, reason: "unknown_participant" };
    if (this.ended) return { ok: false, reason: "conversation_ended" };
    if (!this.participantIds.has("B"))
      return { ok: false, reason: "partner_not_joined" };
    if (!this.isTurnOf(seat)) return { ok: false, reason: "not_your_turn" };

    this.messages.push({ from: seat, text });
    this.ended = endsConversation;
    this.notifyChanged();
    return { ok: true };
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
      const unread = this.messages
        .slice(this.readCount.get(seat))
        .filter((message) => message.from !== seat);
      if (unread.length > 0) {
        this.readCount.set(seat, this.messages.length);
        return { status: "messages", messages: unread, ended: this.ended };
      }
      if (this.ended) return { status: "ended" };
      if (this.participantIds.has("B") && this.isTurnOf(seat)) {
        return {
          status: "your_turn",
          firstMessage: this.messages.length === 0,
        };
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

  private notifyChanged(): void {
    this.changed.resolve();
    this.changed = Promise.withResolvers();
  }
}
