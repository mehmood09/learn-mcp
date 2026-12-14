
import { McpServer } from "@modelcontextprotocol/server";

import { SERVER_CONFIG } from "../config/server.config.js";
import { registerTools } from "../tools/register-tools.js";

export function createServer(): McpServer {
  const server = new McpServer({
    name: SERVER_CONFIG.name,
    version: SERVER_CONFIG.version,
  });

  registerTools(server);

  return server;
}
