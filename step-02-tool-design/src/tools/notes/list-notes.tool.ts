
import type { NotesService } from "../../services/notes/notes.service.js";
import { listNotesInputSchema } from "../../schemas/note.schemas.js";

export function createListNotesTool(service: NotesService) {
  return {
    name: "list_notes",
    config: {
      title: "List Notes",
      description:
        "Retrieve all saved notes. Use this when the user asks to see, list, or browse their notes. Returns note IDs, titles, content, and timestamps.",
      inputSchema: listNotesInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
      },
    },
    handler: async () => {
      try {
        const notes = await service.listNotes();

        return {
          content: [
            {
              type: "text" as const,
              text:
                notes.length === 0
                  ? "No notes found. You can create a new note."
                  : `Found ${notes.length} note(s).`,
            },
          ],
          structuredContent: { notes, count: notes.length },
        };
      } catch {
        return {
          content: [
            {
              type: "text" as const,
              text: "Could not retrieve notes. Please try again.",
            },
          ],
          isError: true,
        };
      }
    },
  };
}
