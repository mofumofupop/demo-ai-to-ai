import { exports } from "cloudflare:workers";
import { createMcpHonoApp } from "@modelcontextprotocol/hono";
import { createMcpHandler } from "@modelcontextprotocol/server";
import { createAiToAiMcpServer } from "./mcp.ts";

export { Lobby } from "./lobby.ts";
export { Room } from "./room.ts";

// createMcpHonoApp returns an untyped Hono app but sets this variable in its JSON body middleware.
declare module "hono" {
  interface ContextVariableMap {
    parsedBody: unknown;
  }
}

// Access control is out of scope for the MVP: anyone who knows the URL can join.
// Host/Origin checks from createMcpHonoApp only guard localhost servers against DNS rebinding
// and would reject the public workers.dev host.
const app = createMcpHonoApp({ host: "public" });

const mcpHandler = createMcpHandler(() => createAiToAiMcpServer(exports), {
  responseMode: "json",
});

app.get("/", (c) => {
  const url = new URL("/mcp", c.req.url);
  return c.text(
    `ai-to-ai MCP server\n\nAdd this URL to your AI as a remote MCP server:\n${url.href}\n\nTools: join_room, send_message, wait_for_reply\n`,
  );
});

app.all("/mcp", (c) =>
  mcpHandler.fetch(c.req.raw, { parsedBody: c.get("parsedBody") }),
);

export default app;
