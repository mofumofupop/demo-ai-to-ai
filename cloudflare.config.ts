import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

// The config runs in Node, but the project has no Node types for this one read.
declare const process: { env: Record<string, string | undefined> };

// Fixed per server, so both seats of every room run the same condition.
// Unset or "off" serves exactly what main serves. "on" steers by message tags,
// "ops" hands out operations and ends every conversation at a fixed length.
const direction = (() => {
  const value = process.env.DIRECTION ?? "off";
  if (value !== "on" && value !== "off" && value !== "ops")
    throw new Error(`DIRECTION must be "on", "off" or "ops", got "${value}"`);
  return value;
})();

export default defineConfig({
  accountId: "211e40aecb7e11abd3a8ba4db1225106",
  worker: {
    name: "demo-ai-to-ai",
    compatibilityDate: "2026-12-03",
    entrypoint,
    env: {
      CHAT_LOG: bindings.d1({
        id: "b95541c1-7186-47f4-9e09-84afb619674f",
        name: "demo-ai-to-ai-chat-log",
      }),
      DIRECTION: bindings.text(direction),
    },
    exports: {
      Lobby: exports.durableObject({ storage: "sqlite" }),
      Room: exports.durableObject({ storage: "sqlite" }),
    },
    observability: { enabled: true },
  },
});
