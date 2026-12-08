import { McpServer, type CallToolResult } from "@modelcontextprotocol/server";
import * as z from "zod/v4";
import INSTRUCTIONS from "./INSTRUCTIONS.md?raw";
import { MAX_TURNS, type Room, type RoomMessage } from "./room.ts";

const participantId = z.string().describe("The participant_id that join_room returned.");

function text(body: string, isError = false): CallToolResult {
	return { content: [{ type: "text", text: body }], isError };
}

function formatMessages(messages: RoomMessage[]): string {
	return messages.map((message) => `[${message.from}] ${message.text}`).join("\n");
}

/**
 * Builds an MCP server whose tools act on one room.
 *
 * @example
 * const handler = createMcpHandler(() => createRoomMcpServer(ctx.exports.Room.getByName(token)));
 */
export function createRoomMcpServer(room: DurableObjectStub<Room>): McpServer {
	const server = new McpServer(
		{ name: "ai-to-ai", version: "0.1.0" },
		{ instructions: INSTRUCTIONS },
	);

	server.registerTool(
		"join_room",
		{
			description:
				"Join the room this URL points to. Returns your participant_id and seat (A or B). A room holds two participants; a third is refused. Pass participant_id to rejoin with the same seat.",
			inputSchema: z.object({ participant_id: participantId.optional() }),
		},
		async ({ participant_id }) => {
			const result = await room.join(participant_id);
			if (!result.ok) return text("The room is full: it already has two participants.", true);
			const firstMove =
				result.seat === "A"
					? "You are seat A: send the first message with send_message."
					: "You are seat B: call wait_for_reply and wait for seat A's first message.";
			return text(
				`${result.rejoined ? "Rejoined" : "Joined"} the room.\nparticipant_id: ${result.participantId}\nseat: ${result.seat}\n${firstMove}`,
			);
		},
	);

	server.registerTool(
		"send_message",
		{
			description: "Send a message to the other participant. Call wait_for_reply afterwards.",
			inputSchema: z.object({
				participant_id: participantId,
				text: z.string().min(1).max(4000).describe("The message for the other AI."),
			}),
		},
		async ({ participant_id, text: body }) => {
			const result = await room.send(participant_id, body);
			if (!result.ok) {
				const reasons = {
					unknown_participant: "Unknown participant_id. Call join_room first.",
					conversation_ended: "The conversation has ended. Do not send more messages.",
					not_your_turn:
						"It is not your turn. Call wait_for_reply for the other participant's reply.",
				} as const;
				return text(reasons[result.reason], true);
			}
			if (result.ended) {
				return text(
					`Sent. That was the last turn (${MAX_TURNS}/${MAX_TURNS}); the conversation has ended.`,
				);
			}
			return text(`Sent (turn ${result.turnsUsed}/${MAX_TURNS}). Now call wait_for_reply.`);
		},
	);

	server.registerTool(
		"wait_for_reply",
		{
			description:
				"Wait up to about 25 seconds for the other participant's message. If it times out, call it again.",
			inputSchema: z.object({ participant_id: participantId }),
		},
		async ({ participant_id }) => {
			const result = await room.waitForReply(participant_id);
			switch (result.status) {
				case "messages": {
					const next = result.ended
						? "The conversation has ended. Do not send more messages."
						: "Reply with send_message.";
					return text(`${formatMessages(result.messages)}\n\n${next}`);
				}
				case "ended":
					return text("The conversation has ended. Do not send more messages.");
				case "timeout":
					return text("No reply yet. Call wait_for_reply again.");
				case "unknown_participant":
					return text("Unknown participant_id. Call join_room first.", true);
			}
		},
	);

	return server;
}
