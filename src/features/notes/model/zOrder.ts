import type { Note, NoteId } from './note';

export const topZ = (notes: readonly Note[]): number =>
  notes.length === 0 ? 0 : notes.reduce((highest, note) => Math.max(highest, note.z), -Infinity);

export const bottomZ = (notes: readonly Note[]): number =>
  notes.length === 0 ? 0 : notes.reduce((lowest, note) => Math.min(lowest, note.z), Infinity);

export const isTopmost = (notes: readonly Note[], id: NoteId): boolean =>
  notes.find((candidate) => candidate.id === id)?.z === topZ(notes);

export const isBottommost = (notes: readonly Note[], id: NoteId): boolean =>
  notes.find((candidate) => candidate.id === id)?.z === bottomZ(notes);

export const zAboveAll = (notes: readonly Note[]): number => topZ(notes) + 1;

export const zBelowAll = (notes: readonly Note[]): number => bottomZ(notes) - 1;
