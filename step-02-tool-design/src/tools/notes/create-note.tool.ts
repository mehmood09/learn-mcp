
import type { NotesService } from "../../services/notes/notes.service.js";
import { createNoteInputSchema } from "../../schemas/note.schemas.js";

export function createCreateNoteTool(service: NotesService) {
  return {
    name: "create_note",
    config: {
      title: "Create Note",
      description:
        "Create and save a new note with a title and content. Use this when the user asks to remember, save, or write down information as a note.",
      inputSchema: createNoteInputSchema,
      annotations: {
        readOnlyHint: false,
        destructiveHint: false,
      },
    },
    handler: async ({
      title,
      content,
    }: {
      title: string;
      content: string;
    }) => {
      try {
        const note = await service.createNote(title, content);

        return {
          content: [
            {
              type: "text" as const,
              text: `Note created successfully.\nTitle: ${note.title}\nID: ${note.id}`,
            },
          ],
          structuredContent: { note },
        };
      } catch {
        return {
          content: [
            {
              type: "text" as const,
              text: "Could not create the note. Please try again.",
            },
          ],
          isError: true,
        };
      }
    },
  };
}
