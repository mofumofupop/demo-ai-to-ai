-- Filled only while the server runs with DIRECTION=on.
-- tags and direction are JSON. direction is what this message's receiver was told to do next.
ALTER TABLE messages ADD COLUMN tags TEXT;
ALTER TABLE messages ADD COLUMN direction TEXT;
