export const notesKeys = {
  root: ['notes'] as const,
  list: () => ['notes', 'list'] as const,
} as const;

export type NotesListKey = ReturnType<typeof notesKeys.list>;
