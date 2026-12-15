import { createMcpHandler } from "agents/mcp/server";

import { createServer } from "./server/create-server.js";

export default {
  fetch(request: Request, env: { NOTES: KVNamespace }, ctx: ExecutionContext) {
    const handler = createMcpHandler(() => createServer(env.NOTES));

    return handler(request, env, ctx);
  },
};