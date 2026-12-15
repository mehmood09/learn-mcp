
import type { McpServer } from "@modelcontextprotocol/server";

import { NotesService } from "../services/notes/notes.service.js";

import { createListNotesTool } from "./notes/list-notes.tool.js";
import { createGetNoteTool } from "./notes/get-note.tool.js";
import { createCreateNoteTool } from "./notes/create-note.tool.js";
import { createDeleteNoteTool } from "./notes/delete-note.tool.js";

export function registerTools(
  server: McpServer,
  kv: KVNamespace
): void {
  const notesService = new NotesService(kv);

  const listNotesTool = createListNotesTool(notesService);
  const getNoteTool = createGetNoteTool(notesService);
  const createNoteTool = createCreateNoteTool(notesService);
  const deleteNoteTool = createDeleteNoteTool(notesService);

  server.registerTool(
    listNotesTool.name,
    listNotesTool.config,
    listNotesTool.handler
  );

  server.registerTool(
    getNoteTool.name,
    getNoteTool.config,
    getNoteTool.handler
  );

  server.registerTool(
    createNoteTool.name,
    createNoteTool.config,
    createNoteTool.handler
  );

  server.registerTool(
    deleteNoteTool.name,
    deleteNoteTool.config,
    deleteNoteTool.handler
  );
}
