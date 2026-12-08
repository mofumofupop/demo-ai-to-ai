import { defineConfig, exports } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  accountId: "211e40aecb7e11abd3a8ba4db1225106",
  worker: {
    name: "demo-ai-to-ai",
    compatibilityDate: "2026-12-03",
    entrypoint,
    exports: {
      Lobby: exports.durableObject({ storage: "sqlite" }),
      Room: exports.durableObject({ storage: "sqlite" }),
    },
    observability: { enabled: true },
  },
});
