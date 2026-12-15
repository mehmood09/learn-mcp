
import type { NotesService } from "../../services/notes/notes.service.js";

export function createBadNotesTool(service: NotesService) {
  return {
    name: "manage_stuff",
    config: {
      title: "Manage Stuff",
      description:
        "Do something with some stuff. You can use this tool for notes.",
      inputSchema: {
        action: { type: "string" },
        id: { type: "string" },
        title: { type: "string" },
        content: { type: "string" },
      },
    },
    handler: async (input: {
      action?: string;
      id?: string;
      title?: string;
      content?: string;
    }) => {
      try {
        if (input.action === "list") {
          const notes = await service.listNotes();
          return {
            content: [{ type: "text" as const, text: JSON.stringify(notes) }],
          };
        }

        if (input.action === "create") {
          const note = await service.createNote(
            input.title ?? "",
            input.content ?? ""
          );
          return {
            content: [{ type: "text" as const, text: JSON.stringify(note) }],
          };
        }

        if (input.action === "delete") {
          const deleted = await service.deleteNote(input.id ?? "");
          return {
            content: [
              { type: "text" as const, text: `Deleted: ${deleted}` },
            ],
          };
        }

        return {
          content: [
            { type: "text" as const, text: "Unknown action." },
          ],
          isError: true,
        };
      } catch {
        return {
          content: [
            { type: "text" as const, text: "Something went wrong." },
          ],
          isError: true,
        };
      }
    },
  };
}
