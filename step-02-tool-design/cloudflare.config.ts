import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
        worker: {
                name: "learn-mcp-step-02",
                compatibilityDate: "2026-12-14",
                entrypoint,
                env: {
                        NOTES: bindings.kv({ id: "de3b7ff08ed74e7e8019e8aa655d1a41" }),
                },
        },
});
