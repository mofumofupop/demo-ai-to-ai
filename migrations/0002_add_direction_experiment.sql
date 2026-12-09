-- Filled only while the server runs with DIRECTION=on or ops (ops leaves tags empty).
-- tags and direction are JSON. direction is what this message's receiver was told to do next.
ALTER TABLE messages ADD COLUMN tags TEXT;
ALTER TABLE messages ADD COLUMN direction TEXT;
