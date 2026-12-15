import type { Note } from "../../types/note.types.js";

export class NotesService {
  constructor(private readonly kv: KVNamespace) {}

  async listNotes(): Promise<Note[]> {
    const result = await this.kv.list({ prefix: "note:" });

    const notes = await Promise.all(
      result.keys.map(async ({ name }) => {
        const data = await this.kv.get(name);
        return data ? (JSON.parse(data) as Note) : null;
      })
    );

    return notes.filter((note): note is Note => note !== null);
  }

  async getNote(id: string): Promise<Note | null> {
    const data = await this.kv.get(`note:${id}`);
    return data ? (JSON.parse(data) as Note) : null;
  }

  async createNote(title: string, content: string): Promise<Note> {
    const now = new Date().toISOString();

    const note: Note = {
      id: crypto.randomUUID(),
      title,
      content,
      createdAt: now,
      updatedAt: now,
    };

    await this.kv.put(`note:${note.id}`, JSON.stringify(note));

    return note;
  }

  async deleteNote(id: string): Promise<boolean> {
    const existing = await this.kv.get(`note:${id}`);

    if (!existing) return false;

    await this.kv.delete(`note:${id}`);
    return true;
  }
}