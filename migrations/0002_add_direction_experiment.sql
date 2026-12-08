-- tags and direction are JSON. direction is what this message's receiver was told to do next.
-- directed records whether the room took part in steering, so both halves can be compared.
ALTER TABLE messages ADD COLUMN tags TEXT;
ALTER TABLE messages ADD COLUMN direction TEXT;
ALTER TABLE messages ADD COLUMN directed INTEGER CHECK (directed IN (0, 1));
