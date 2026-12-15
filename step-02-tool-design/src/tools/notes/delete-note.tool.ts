
import type { NotesService } from "../../services/notes/notes.service.js";
import { deleteNoteInputSchema } from "../../schemas/note.schemas.js";

export function createDeleteNoteTool(service: NotesService) {
  return {
    name: "delete_note",
    config: {
      title: "Delete Note",
      description:
        "Permanently delete a saved note using its exact ID. Use this only when the user explicitly asks to delete or remove a specific note. Never delete a note based on an assumption.",
      inputSchema: deleteNoteInputSchema,
      annotations: {
        readOnlyHint: false,
        destructiveHint: true,
      },
    },
    handler: async ({ id }: { id: string }) => {
      try {
        const deleted = await service.deleteNote(id);

        if (!deleted) {
          return {
            content: [
              {
                type: "text" as const,
                text: `No note found with ID: ${id}. Nothing was deleted.`,
              },
            ],
            isError: true,
          };
        }

        return {
          content: [
            {
              type: "text" as const,
              text: `Note with ID ${id} was deleted successfully.`,
            },
          ],
          structuredContent: {
            success: true,
            deletedId: id,
          },
        };
      } catch {
        return {
          content: [
            {
              type: "text" as const,
              text: "Could not delete the note. Please try again.",
            },
          ],
          isError: true,
        };
      }
    },
  };
}
