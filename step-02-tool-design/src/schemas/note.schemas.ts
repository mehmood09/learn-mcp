import { z } from "zod";

export const listNotesInputSchema = z.object({});

export const getNoteInputSchema = z.object({
  id: z.string().trim().min(1, "Note ID is required").max(100),
});

export const createNoteInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title cannot be empty")
    .max(120, "Title must not exceed 120 characters"),
  content: z
    .string()
    .trim()
    .min(1, "Content cannot be empty")
    .max(10000, "Content must not exceed 10000 characters"),
});

export const deleteNoteInputSchema = z.object({
  id: z.string().trim().min(1, "Note ID is required").max(100),
});
