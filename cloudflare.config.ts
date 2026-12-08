import { bindings, defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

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
    },
    exports: {
      Lobby: exports.durableObject({ storage: "sqlite" }),
      Room: exports.durableObject({ storage: "sqlite" }),
    },
    observability: { enabled: true },
  },
});
