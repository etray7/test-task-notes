import type { Note, NoteId, NotePatch } from '../model/note';

export const EMPTY_NOTES: readonly Note[] = [];

export const upsertNote = (notes: readonly Note[], note: Note): readonly Note[] =>
  notes.some((candidate) => candidate.id === note.id)
    ? notes.map((candidate) => (candidate.id === note.id ? note : candidate))
    : [...notes, note];

export const patchNote = (
  notes: readonly Note[],
  id: NoteId,
  patch: NotePatch,
): readonly Note[] =>
  notes.map((note) => (note.id === id ? { ...note, ...patch } : note));

export const removeNote = (notes: readonly Note[], id: NoteId): readonly Note[] =>
  notes.filter((note) => note.id !== id);
