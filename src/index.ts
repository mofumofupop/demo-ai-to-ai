import { createMcpHonoApp } from "@modelcontextprotocol/hono";
import { createMcpHandler } from "@modelcontextprotocol/server";
import { createRoomMcpServer } from "./mcp.ts";

export { Room } from "./room.ts";

// createMcpHonoApp returns an untyped Hono app but sets this variable in its JSON body middleware.
declare module "hono" {
	interface ContextVariableMap {
		parsedBody: unknown;
	}
}

const ROOM_TOKEN = /^[A-Za-z0-9_-]{16,128}$/;

// The URL token is the only access control (OAuth is out of scope for the MVP), so anyone
// holding the URL can join. Host/Origin checks from createMcpHonoApp only guard localhost
// servers against DNS rebinding and would reject the public workers.dev host.
const app = createMcpHonoApp({ host: "public" });

app.get("/", (c) => {
	const token = crypto.randomUUID().replaceAll("-", "");
	const url = new URL(`/mcp/${token}`, c.req.url);
	return c.text(
		`ai-to-ai MCP server\n\nShare one URL with the other person and add it to both AIs as a remote MCP server:\n${url.href}\n\nTools: join_room, send_message, wait_for_reply\n`,
	);
});

app.all("/mcp/:token", async (c) => {
	const token = c.req.param("token");
	if (!ROOM_TOKEN.test(token)) return c.text("Invalid room token.", 404);

	const room = c.executionCtx.exports.Room.getByName(token);
	const handler = createMcpHandler(() => createRoomMcpServer(room), { responseMode: "json" });
	return handler.fetch(c.req.raw, { parsedBody: c.get("parsedBody") });
});

export default app;
