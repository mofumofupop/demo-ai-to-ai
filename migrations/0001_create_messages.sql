-- room_id is the Room Durable Object's id, so one value groups one conversation.
CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  room_id TEXT NOT NULL,
  seat TEXT NOT NULL CHECK (seat IN ('A', 'B')),
  text TEXT NOT NULL,
  ends_conversation INTEGER NOT NULL CHECK (ends_conversation IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX messages_by_room ON messages (room_id, id);
