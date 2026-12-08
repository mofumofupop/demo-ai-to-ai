import { DurableObject } from "cloudflare:workers";
import type { Seat } from "./room.ts";

const WAITING_ROOM_KEY = "waitingRoomId";

/**
 * Pairs callers into rooms: the first caller opens a room as seat A, the next one fills it as seat B.
 * Only the waiting room's id is persisted, because this object idles (and may be evicted)
 * while seat A is long-polling its Room.
 */
export class Lobby extends DurableObject {
  claimSeat(): { roomId: string; seat: Seat } {
    const waitingRoomId = this.ctx.storage.kv.get<string>(WAITING_ROOM_KEY);
    if (waitingRoomId) {
      this.ctx.storage.kv.delete(WAITING_ROOM_KEY);
      return { roomId: waitingRoomId, seat: "B" };
    }
    const roomId = crypto.randomUUID();
    this.ctx.storage.kv.put(WAITING_ROOM_KEY, roomId);
    return { roomId, seat: "A" };
  }
}
