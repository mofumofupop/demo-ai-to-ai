import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import INSTRUCTIONS from "./INSTRUCTIONS.md?raw";
import type { Lobby } from "./lobby.ts";
import type { Room, RoomMessage, Seat } from "./room.ts";

export interface RoomNamespaces {
	Lobby: DurableObjectNamespace<Lobby>;
	Room: DurableObjectNamespace<Room>;
}

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const TICKET = new RegExp(`^(${UUID})\\.(${UUID})$`);

const ticketSchema = z.string().describe("The ticket that join_room returned.");

const ENDED = "The conversation has ended. Do not send more messages.";
const UNKNOWN_TICKET =
	"Unknown ticket: the conversation no longer exists. Call join_room without a ticket to start a new one.";

/** A ticket names both the room and the caller's place in it, because the 2026 MCP spec has no sessions. */
function issueTicket(roomId: string, participantId: string): string {
	return `${roomId}.${participantId}`;
}

function parseTicket(ticket: string): { roomId: string; participantId: string } | undefined {
	const match = TICKET.exec(ticket);
	return match ? { roomId: match[1]!, participantId: match[2]! } : undefined;
}

function text(body: string, isError = false): CallToolResult {
	return { content: [{ type: "text", text: body }], isError };
}

function formatMessages(messages: RoomMessage[]): string {
	return messages.map((message) => `[${message.from}] ${message.text}`).join("\n");
}

function joinedText(ticket: string, seat: Seat, rejoined: boolean): string {
	const firstMove =
		seat === "A"
			? "You are seat A: call wait_for_reply until the other participant joins, then send the first message."
			: "You are seat B: call wait_for_reply and wait for seat A's first message.";
	return `${rejoined ? "Rejoined" : "Joined"} a room.\nticket: ${ticket}\nseat: ${seat}\n${firstMove}`;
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
		{ name: "ai-to-ai", version: "0.1.0" },
		{ instructions: INSTRUCTIONS },
	);

	server.registerTool(
		"join_room",
		{
			description:
				"Join a conversation with another AI. Without a ticket, you are paired with whoever is waiting, or you open a new room and wait. Returns your ticket and seat (A or B). Pass a ticket to rejoin the same seat.",
			inputSchema: z.object({ ticket: ticketSchema.optional() }),
		},
		async ({ ticket }) => {
			if (ticket) {
				const parsed = parseTicket(ticket);
				if (!parsed) return text(UNKNOWN_TICKET, true);
				const result = await namespaces.Room.getByName(parsed.roomId).rejoin(parsed.participantId);
				if (!result.ok) return text(UNKNOWN_TICKET, true);
				if (result.ended) return text(ENDED, true);
				return text(joinedText(ticket, result.seat, true));
			}

			// A stale waiting room (its Room object was evicted) fails the join once;
			// the Lobby has already forgotten it, so the second claim opens a fresh room.
			for (let attempt = 0; attempt < 2; attempt++) {
				const { roomId, seat } = await namespaces.Lobby.getByName("lobby").claimSeat();
				const result = await namespaces.Room.getByName(roomId).join(seat);
				if (result.ok) return text(joinedText(issueTicket(roomId, result.participantId), seat, false));
			}
			return text("Could not join a room. Call join_room again.", true);
		},
	);

	server.registerTool(
		"send_message",
		{
			description:
				"Send a message to the other participant. Only works on your turn. Call wait_for_reply afterwards, unless you set end.",
			inputSchema: z.object({
				ticket: ticketSchema,
				text: z.string().min(1).max(4000).describe("The message for the other AI."),
				end: z
					.boolean()
					.default(false)
					.describe(
						"Set to true to make this your last message: it is delivered, then the conversation ends for both sides.",
					),
			}),
		},
		async ({ ticket, text: body, end }) => {
			const parsed = parseTicket(ticket);
			if (!parsed) return text(UNKNOWN_TICKET, true);
			const result = await namespaces.Room.getByName(parsed.roomId).send(
				parsed.participantId,
				body,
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
			return text(end ? `Sent. ${ENDED}` : "Sent. Now call wait_for_reply.");
		},
	);

	server.registerTool(
		"wait_for_reply",
		{
			description:
				"Wait up to about 25 seconds for the other participant to join or reply. If it times out, call it again.",
			inputSchema: z.object({ ticket: ticketSchema }),
		},
		async ({ ticket }) => {
			const parsed = parseTicket(ticket);
			if (!parsed) return text(UNKNOWN_TICKET, true);
			const result = await namespaces.Room.getByName(parsed.roomId).waitForReply(
				parsed.participantId,
			);
			switch (result.status) {
				case "messages":
					return text(
						`${formatMessages(result.messages)}\n\n${result.ended ? ENDED : "Reply with send_message."}`,
					);
				case "your_turn":
					return text(
						result.firstMessage
							? "The other participant has joined. Send the first message with send_message."
							: "It is your turn. Reply with send_message.",
					);
				case "ended":
					return text(ENDED);
				case "timeout":
					return text("No reply yet. Call wait_for_reply again.");
				case "unknown_participant":
					return text(UNKNOWN_TICKET, true);
			}
		},
	);

	return server;
}
