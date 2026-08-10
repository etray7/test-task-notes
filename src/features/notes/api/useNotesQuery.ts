import { useQuery, type QueryClient } from '@tanstack/react-query';
import { toUserMessage } from '@services/errors';
import { notesApi } from '@services/notes';
import { useCallback } from 'react';
import type { Note, NoteId } from '../model/note';
import { toNotes } from './noteMapper';
import { EMPTY_NOTES } from './notesCache';
import { notesKeys } from './notesKeys';

const EMPTY_IDS: readonly NoteId[] = [];

const fetchNotes = async (): Promise<readonly Note[]> => toNotes(await notesApi.list());

export const notesQueryOptions = {
  queryKey: notesKeys.list(),
  queryFn: fetchNotes,
} as const;

export const readNotesCache = (client: QueryClient): readonly Note[] =>
  client.getQueryData<readonly Note[]>(notesKeys.list()) ?? EMPTY_NOTES;

const selectIds = (notes: readonly Note[]): readonly NoteId[] => notes.map((note) => note.id);

const selectCount = (notes: readonly Note[]): number => notes.length;

export const useNoteIds = (): readonly NoteId[] => {
  const { data } = useQuery({ ...notesQueryOptions, select: selectIds });
  return data ?? EMPTY_IDS;
};

export const useNote = (id: NoteId): Note | undefined => {
  const select = useCallback(
    (notes: readonly Note[]): Note | undefined => notes.find((note) => note.id === id),
    [id],
  );

  return useQuery({ ...notesQueryOptions, select }).data;
};

export interface NotesStatus {
  readonly count: number;
  readonly isPending: boolean;
  readonly isError: boolean;
  readonly errorMessage: string | null;
  readonly retry: () => void;
}

export const useNotesStatus = (): NotesStatus => {
  const { data, isPending, isError, error, refetch } = useQuery({
    ...notesQueryOptions,
    select: selectCount,
  });

  const retry = useCallback((): void => {
    void refetch();
  }, [refetch]);

  return {
    count: data ?? 0,
    isPending,
    isError,
    errorMessage: error === null ? null : toUserMessage(error),
    retry,
  };
};
