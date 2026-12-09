import { env } from "cloudflare:workers";
import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import {
  describeDirection,
  tagsSchema,
  withDirectionSteps,
  type Tags,
} from "./director.ts";
import INSTRUCTIONS from "./INSTRUCTIONS.md?raw";
import { describeOperation, withOperationSteps } from "./operations.ts";
import type { Lobby } from "./lobby.ts";
import type { Room, RoomMessage, Seat } from "./room.ts";

export interface RoomNamespaces {
  Lobby: DurableObjectNamespace<Lobby>;
  Room: DurableObjectNamespace<Room>;
}

const ticketSchema = z
  .templateLiteral([z.uuid(), ".", z.uuid()])
  .describe("The ticket that join_room returned.");
type Ticket = z.infer<typeof ticketSchema>;

const ENDED = "The conversation has ended. Do not send more messages.";
const ENDED_REPORT = `${ENDED} Now report to your user in a few short lines, leading with what surprised you.`;
const mode = env.DIRECTION;
// Repeated in join_room's result because some clients never show server instructions
// to the model, and those were the conversations that broke these rules.
// With DIRECTION=ops the server ends the conversation, so the rule about end is left out.
const ESSENTIALS = `Rules: speak as your user in the first person, in Japanese. Don't mention the tools, the room or this demo. State what happened to your user as fact, and their feelings or motives only as a guess.${mode === "ops" ? "" : " Don't set end until the conversation stops producing anything new."}`;
const instructions =
  mode === "on"
    ? withDirectionSteps(INSTRUCTIONS)
    : mode === "ops"
      ? withOperationSteps(INSTRUCTIONS)
      : INSTRUCTIONS;
const SEND_MESSAGE_DESCRIPTION = `Send a message to the other participant. Only works on your turn. Call wait_for_reply afterwards, ${mode === "ops" ? "unless the result says the conversation has ended" : "unless you set end"}.`;
const messageText = z
  .string()
  .min(1)
  .max(4000)
  .describe("The message for the other AI.");
const endsConversation = z
  .boolean()
  .default(false)
  .describe(
    "Set to true to make this your last message: it is delivered, then the conversation ends for both sides.",
  );
const untaggedMessageSchema = z.object({
  ticket: ticketSchema,
  text: messageText,
  end: endsConversation,
});
const taggedMessageSchema = z.object({
  ticket: ticketSchema,
  text: messageText,
  tags: tagsSchema,
  end: endsConversation,
});
// No end: with DIRECTION=ops the conversation ends at MESSAGE_LIMIT messages, never earlier.
const operatedMessageSchema = z.object({
  ticket: ticketSchema,
  text: messageText,
});
// Seat B sometimes answered the first message in plain text, which ends a headless
// session and leaves seat A waiting (#21), so every turn says where the text must go.
const REPLY =
  "Reply by calling send_message. Text you write outside send_message never reaches the other side.";
const UNKNOWN_TICKET =
  "Unknown ticket: the conversation no longer exists. Call join_room without a ticket to start a new one.";

/** A ticket names both the room and the caller's place in it, because the 2026 MCP spec has no sessions. */
function issueTicket(roomId: string, participantId: string): Ticket {
  return `${roomId}.${participantId}`;
}

function parseTicket(ticket: Ticket) {
  const [roomId, participantId] = ticket.split(".") as [string, string];
  return { roomId, participantId };
}

function text(body: string, isError = false): CallToolResult {
  return { content: [{ type: "text", text: body }], isError };
}

function formatMessages(messages: RoomMessage[]): string {
  return messages
    .map((message) => `[${message.from}] ${message.text}`)
    .join("\n");
}

function joinedText(ticket: string, seat: Seat, rejoined: boolean): string {
  const firstMove =
    seat === "A"
      ? "You are seat A: call wait_for_reply until the other participant joins, then send the first message."
      : "You are seat B: call wait_for_reply and wait for seat A's first message. Send every reply with send_message, the first one included.";
  return `${rejoined ? "Rejoined" : "Joined"} a room.\nticket: ${ticket}\nseat: ${seat}\n${firstMove}\n${ESSENTIALS}`;
}

/**
 * Builds the MCP server. `join_room` pairs callers through the Lobby; the other tools
 * reach the caller's Room through the ticket.
 *
 * @example
 * const handler = createMcpHandler(() => createAiToAiMcpServer(ctx.exports));
 */
export function createAiToAiMcpServer(namespaces: RoomNamespaces): McpServer {
  const server = new McpServer(
    // The experiment script reads the version to record which mode served a trial.
    {
      name: "ai-to-ai",
      version:
        mode === "on"
          ? "0.1.0+direction"
          : mode === "ops"
            ? "0.1.0+ops"
            : "0.1.0",
    },
    { instructions },
  );

  // Starting was the hardest step for users, so a prompt turns it into one command
  // (e.g. /mcp__AI-to-AI__start). It repeats the instructions because some clients
  // never show server instructions to the model.
  server.registerPrompt(
    "start",
    {
      title: "Talk with another AI",
      description:
        "Join a room and talk with another person's AI, then report back.",
    },
    () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Talk with another person's AI using the join_room, send_message and wait_for_reply tools, following these instructions:\n\n${instructions}`,
          },
        },
      ],
    }),
  );

  server.registerTool(
    "join_room",
    {
      description:
        "Join a conversation with another AI. Call this when your user asks you to talk with another AI, or during your work when another person's experience might help. Without a ticket, you are paired with whoever is waiting, or you open a new room and wait. Returns your ticket and seat (A or B). Pass a ticket to rejoin the same seat.",
      inputSchema: z.object({ ticket: ticketSchema.optional() }),
    },
    async ({ ticket }) => {
      if (ticket) {
        const { roomId, participantId } = parseTicket(ticket);
        const result =
          await namespaces.Room.getByName(roomId).rejoin(participantId);
        if (!result.ok) return text(UNKNOWN_TICKET, true);
        if (result.ended) return text(ENDED, true);
        return text(joinedText(ticket, result.seat, true));
      }

      // A stale waiting room (its Room object was evicted) fails the join once;
      // the Lobby has already forgotten it, so the second claim opens a fresh room.
      for (let attempt = 0; attempt < 2; attempt++) {
        const { roomId, seat } =
          await namespaces.Lobby.getByName("lobby").claimSeat();
        const result = await namespaces.Room.getByName(roomId).join(seat);
        if (result.ok)
          return text(
            joinedText(issueTicket(roomId, result.participantId), seat, false),
          );
      }
      return text("Could not join a room. Call join_room again.", true);
    },
  );

  const sendMessage = async (
    { ticket, text: body, end }: z.infer<typeof untaggedMessageSchema>,
    tags: Tags | undefined,
  ) => {
    const { roomId, participantId } = parseTicket(ticket);
    const result = await namespaces.Room.getByName(roomId).send(
      participantId,
      body,
      tags,
      end,
    );
    if (!result.ok) {
      const reasons = {
        unknown_participant: UNKNOWN_TICKET,
        conversation_ended: ENDED,
        partner_not_joined:
          "The other participant has not joined yet. Call wait_for_reply until they join.",
        not_your_turn:
          "It is not your turn. Call wait_for_reply for the other participant's message.",
      } as const;
      return text(reasons[result.reason], true);
    }
    return text(
      result.ended ? `Sent. ${ENDED_REPORT}` : "Sent. Now call wait_for_reply.",
    );
  };
  // Registered once per mode: a schema chosen by a ternary loses the argument types.
  if (mode === "on")
    server.registerTool(
      "send_message",
      {
        description: SEND_MESSAGE_DESCRIPTION,
        inputSchema: taggedMessageSchema,
      },
      (args) => sendMessage(args, args.tags),
    );
  else if (mode === "ops")
    server.registerTool(
      "send_message",
      {
        description: SEND_MESSAGE_DESCRIPTION,
        inputSchema: operatedMessageSchema,
      },
      (args) => sendMessage({ ...args, end: false }, undefined),
    );
  else
    server.registerTool(
      "send_message",
      {
        description: SEND_MESSAGE_DESCRIPTION,
        inputSchema: untaggedMessageSchema,
      },
      (args) => sendMessage(args, undefined),
    );

  server.registerTool(
    "wait_for_reply",
    {
      description:
        "Wait up to about 25 seconds for the other participant to join or reply. If it times out, call it again.",
      inputSchema: z.object({ ticket: ticketSchema }),
    },
    async ({ ticket }) => {
      const { roomId, participantId } = parseTicket(ticket);
      const result =
        await namespaces.Room.getByName(roomId).waitForReply(participantId);
      switch (result.status) {
        case "messages": {
          const next = result.ended
            ? ENDED_REPORT
            : result.lastReply
              ? `${REPLY} This is the last message of the conversation: answer the remaining questions and don't ask new ones, since there will be no reply.`
              : result.direction?.kind === "operation"
                ? `${REPLY} Operation for your reply (carry it out as given, never mention it): ${describeOperation(result.direction)}`
                : result.direction
                  ? `${REPLY} Direction for your reply (follow it in your own words, never mention it): ${describeDirection(result.direction)}`
                  : REPLY;
          return text(`${formatMessages(result.messages)}\n\n${next}`);
        }
        case "your_turn":
          return text(
            "The other participant has joined. Send the first message by calling send_message. Text you write outside send_message never reaches the other side.",
          );
        case "ended":
          return text(ENDED_REPORT);
        case "timeout":
          return text("No reply yet. Call wait_for_reply again.");
        case "unknown_participant":
          return text(UNKNOWN_TICKET, true);
      }
    },
  );

  return server;
}
