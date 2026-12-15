
import type { NotesService } from "../../services/notes/notes.service.js";
import { getNoteInputSchema } from "../../schemas/note.schemas.js";

export function createGetNoteTool(service: NotesService) {
  return {
    name: "get_note",
    config: {
      title: "Get Note",
      description:
        "Retrieve one specific saved note by its ID. Use this when the user asks to read, view, or find a particular note.",
      inputSchema: getNoteInputSchema,
      annotations: {
        readOnlyHint: true,
        destructiveHint: false,
      },
    },
    handler: async ({ id }: { id: string }) => {
      try {
        const note = await service.getNote(id);

        if (!note) {
          return {
            content: [
              {
                type: "text" as const,
                text: `No note found with ID: ${id}. Check the ID or list notes to find the correct one.`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text" as const,
              text: `Note: ${note.title}\n\n${note.content}`,
            },
          ],
          structuredContent: { note },
        };
      } catch {
        return {
          content: [
            {
              type: "text" as const,
              text: "Could not retrieve this note. Please try again.",
            },
          ],
          isError: true,
        };
      }
    },
  };
}
