
import { createMcpHandler } from "agents/mcp/server";

import { createServer } from "./server/create-server.js";

// Create the stateless MCP HTTP handler.
const handler = createMcpHandler(createServer);

// Cloudflare Worker entry point.
export default {
  fetch: handler,
};
