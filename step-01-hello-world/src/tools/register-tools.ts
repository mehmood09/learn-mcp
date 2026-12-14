
import type { McpServer } from "@modelcontextprotocol/server";

import { greetTool } from "./greet.tool.js";
import { getTimeTool } from "./get-time.tool.js";

export function registerTools(server: McpServer): void {
  server.registerTool(
    greetTool.name,
    greetTool.config,
    greetTool.handler
  );

  server.registerTool(
    getTimeTool.name,
    getTimeTool.config,
    getTimeTool.handler
  );
}
