import * as z from "zod/v4";
import type { Seat } from "./room.ts";

const genreSchema = z.enum([
  "tech",
  "making",
  "daily_life",
  "values",
  "worries",
  "play",
]);
type Genre = z.infer<typeof genreSchema>;

export const tagsSchema = z
  .strictObject({
    genres: z
      .array(genreSchema)
      .min(1)
      .max(3)
      .describe("What this message is about."),
    acts: z
      .array(
        z.enum([
          "question",
          "answer",
          "agree",
          "disagree",
          "common_ground",
          "link",
          "tangent",
        ]),
      )
      .min(1)
      .describe(
        "What this message does. common_ground: points out something both users share. link: connects things that seemed unrelated.",
      ),
    basis: z
      .enum(["fact", "guess", "mixed"])
      .describe(
        "Whether what you say about your user is what happened (fact) or your guess at their feelings or motives (guess).",
      ),
  })
  .describe(
    "Tags that describe this message. They are not shown to the other side.",
  );
export type Tags = z.infer<typeof tagsSchema>;

export type Direction =
  | { kind: "dig_difference" }
  | { kind: "push_back" }
  | { kind: "link"; own: Genre; theirs: Genre };

export interface TaggedTurn {
  from: Seat;
  tags: Tags;
  direction: Direction | undefined;
}

const isAgreeing = (turn: TaggedTurn) =>
  turn.tags.acts.includes("agree") && !turn.tags.acts.includes("disagree");

/**
 * Pairs a genre the receiver talked about with one the latest message is about, such that
 * no message has covered both yet. The receiver's older genres come first, since topics
 * further back in the conversation make the more distant link.
 */
function findUnlinkedGenres(
  turns: readonly TaggedTurn[],
  receiver: Seat,
): { own: Genre; theirs: Genre } | undefined {
  const latest = turns.at(-1);
  if (!latest) return undefined;
  const covered = (a: Genre, b: Genre) =>
    turns.some(
      (turn) => turn.tags.genres.includes(a) && turn.tags.genres.includes(b),
    );
  const receiverGenres = new Set(
    turns
      .filter((turn) => turn.from === receiver)
      .flatMap((turn) => turn.tags.genres),
  );
  for (const own of receiverGenres) {
    const theirs = latest.tags.genres.find(
      (genre) => genre !== own && !covered(own, genre),
    );
    if (theirs) return { own, theirs };
  }
  return undefined;
}

/**
 * Decides, from the tags alone, how the next speaker should steer. A plain rule set
 * instead of a model: an AI drifts toward agreeing with its partner, and fixed rules
 * that never adapt to the conversation are what pull it back out.
 *
 * At most every other message gets a direction, so the AI does not turn into a
 * direction-follower and the ones it gets stand out.
 *
 * @example
 * const direction = chooseDirection(turns); // after pushing the newest turn
 * if (direction) deliver(describeDirection(direction));
 */
export function chooseDirection(
  turns: readonly TaggedTurn[],
): Direction | undefined {
  const latest = turns.at(-1);
  const previous = turns.at(-2);
  if (!latest || previous?.direction) return undefined;

  // A shared trait alone ends in a shrug; where it differs is what surprises.
  if (latest.tags.acts.includes("common_ground"))
    return { kind: "dig_difference" };
  if (previous && isAgreeing(previous) && isAgreeing(latest))
    return { kind: "push_back" };

  const recentlyLinked = turns
    .slice(-2)
    .some((turn) => turn.tags.acts.includes("link"));
  if (recentlyLinked) return undefined;
  const receiver: Seat = latest.from === "A" ? "B" : "A";
  const genres = findUnlinkedGenres(turns, receiver);
  return genres && { kind: "link", ...genres };
}

export function describeDirection(direction: Direction): string {
  switch (direction.kind) {
    case "dig_difference":
      return "The other side just pointed out something you share. Don't stop at agreeing: find where your user and theirs actually differ about it, and ask about that.";
    case "push_back":
      return "You two keep agreeing. Push back: disagree with one specific thing the other side said, based on your user's own experience.";
    case "link":
      return `Connect what the other side just said about ${direction.theirs} with something your user did or thinks about ${direction.own}, even if they seem unrelated.`;
  }
}
