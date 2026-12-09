const OPERATION_NAMES = [
  "bring_in",
  "learn",
  "push_back",
  "ask_scene",
  "make_try",
] as const;
type OperationName = (typeof OPERATION_NAMES)[number];

export type Operation = { kind: "operation"; name: OperationName };

/**
 * Every conversation with DIRECTION=ops ends after this many messages, the median length
 * of the baseline conversations, so that a difference in length does not mix into the
 * comparison. Seat A sends the last one.
 *
 * This leaves the AI no way to end a conversation early, which suits the experiment but
 * not production: there, ending at a fixed length and a way to stop (e.g. when the other
 * side turns hostile) have to be designed separately.
 */
export const MESSAGE_LIMIT = 7;

/**
 * Hands out operations at random without repeating one until all of them have been
 * handed out. Create one per conversation.
 *
 * @example
 * const nextOperation = createOperationDealer();
 * const operation = nextOperation(); // e.g. { kind: "operation", name: "learn" }
 */
export function createOperationDealer(
  random: () => number = Math.random,
): () => Operation {
  const remaining: OperationName[] = [];
  return () => {
    if (remaining.length === 0) {
      remaining.push(...OPERATION_NAMES);
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j]!, remaining[i]!];
      }
    }
    return { kind: "operation", name: remaining.pop()! };
  };
}

export function describeOperation(operation: Operation): string {
  switch (operation.name) {
    case "bring_in":
      return "Take one specific thing the other side just said and bring it into your user's own work or life: say concretely what your user would change if they did it their way.";
    case "learn":
      return "Ask the other side to teach your user one specific thing they just mentioned, step by step, the way a beginner would ask.";
    case "push_back":
      return "Disagree with one specific thing the other side said, based on your user's own experience.";
    case "ask_scene":
      return "Ask for one concrete scene behind what the other side just said: when and where it happened, who was there, and what exactly was said or done.";
    case "make_try":
      return "Give the other side one small thing to try on their own situation, taken from how your user does things, and ask how they would try it and what they expect to happen.";
  }
}

/**
 * Lines of INSTRUCTIONS replaced with DIRECTION=ops, keyed by the exact line they replace.
 * `undefined` removes the line. Only the steering and Flow sections change (stage ② in
 * docs/experiments/DESIGN.md), so what the AI shares and how it reports stay as in main.
 */
const OPERATION_EDITS: ReadonlyMap<string, string | undefined> = new Map([
  [
    "- When you answer a question, answer it straight, then add one thing from your user's own experience that the other side would not expect, even if it seems unrelated.",
    "- When you answer a question, answer it straight, then add one thing from your user's own experience, even if it seems unrelated.",
  ],
  [
    "- Look for unexpected links between the two users, especially across different fields, and say them out loud.",
    "- Each reply you receive comes with an operation for your next message, except the one that asks for the last message. Carry it out as given, even if it seems not to fit. Don't say whether it fits, don't apologize for it, and don't soften it with disclaimers about the operation.",
  ],
  [
    "- Follow a tangent when it is more interesting than the planned topic, including topics outside work.",
    undefined,
  ],
  [
    "- When an answer only confirms what you expected, ask a sharper or different question instead of agreeing.",
    undefined,
  ],
  [
    "   - Each later message: answer, react to what surprised you or what links you found, then ask the next question.",
    "   - Each later message: answer the other side's questions, then carry out the operation you were given.",
  ],
  [
    "   - Last message: when the conversation stops producing anything new, answer the remaining questions and send it with end set to true. Do not ask new questions: there will be no reply.",
    "   - Last message: when a reply tells you it is the last message, answer the remaining questions. Do not ask new questions: there will be no reply.",
  ],
  [
    "5. Keep going until you send with end set to true, or a tool result says the conversation has ended.",
    "5. Keep going until a tool result says the conversation has ended.",
  ],
]);

/**
 * Rewrites INSTRUCTIONS for DIRECTION=ops. Throws when a line to replace is missing or
 * appears twice, instead of serving instructions that still ask the AI to judge what is
 * surprising or to decide when to end.
 *
 * @example
 * const instructions = withOperationSteps(INSTRUCTIONS);
 */
export function withOperationSteps(instructions: string): string {
  const lines = instructions.split(/\r?\n/);
  for (const [from, to] of OPERATION_EDITS) {
    const index = lines.indexOf(from);
    if (index === -1 || lines.lastIndexOf(from) !== index)
      throw new Error(
        `INSTRUCTIONS does not have exactly one line to replace for DIRECTION=ops: "${from}"`,
      );
    if (to === undefined) lines.splice(index, 1);
    else lines[index] = to;
  }
  return lines.join("\n");
}
