
import { describe, expect, it } from "vite-plus/test";
import { NotesService } from "../../src/services/notes/notes.service.js";

function createMockKV(): KVNamespace {
  const store = new Map<string, string>();

  return {
    get: async (key: string) => store.get(key) ?? null,

    put: async (key: string, value: string) => {
      store.set(key, value);
    },

    delete: async (key: string) => {
      store.delete(key);
    },

    list: async ({ prefix = "" } = {}) => ({
      keys: [...store.keys()]
        .filter((key) => key.startsWith(prefix))
        .map((name) => ({ name })),
      list_complete: true,
    }),
  } as unknown as KVNamespace;
}

describe("NotesService", () => {
  it("creates and retrieves a note", async () => {
    const service = new NotesService(createMockKV());

    const created = await service.createNote(
      "Test Note",
      "Testing note content",
    );

    const retrieved = await service.getNote(created.id);

    expect(retrieved).toEqual(created);
  });

  it("lists saved notes", async () => {
    const service = new NotesService(createMockKV());

    await service.createNote("Note One", "Content One");
    await service.createNote("Note Two", "Content Two");

    const notes = await service.listNotes();

    expect(notes).toHaveLength(2);
  });

  it("deletes an existing note", async () => {
    const service = new NotesService(createMockKV());

    const note = await service.createNote("Delete Me", "Temporary content");

    expect(await service.deleteNote(note.id)).toBe(true);
    expect(await service.getNote(note.id)).toBeNull();
  });

  it("returns false when deleting a missing note", async () => {
    const service = new NotesService(createMockKV());

    expect(await service.deleteNote("missing-id")).toBe(false);
  });
});
