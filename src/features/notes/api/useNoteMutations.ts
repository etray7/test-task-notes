import type { Rect } from '@lib/geometry';
import { notesApi } from '@services/notes';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';
import type { Note, NoteColor, NoteId, NotePatch } from '../model/note';
import { isBottommost, isTopmost, zAboveAll, zBelowAll } from '../model/zOrder';
import { toCreateDto, toNote, toPatchDto } from './noteMapper';
import { patchNote, removeNote, upsertNote, EMPTY_NOTES } from './notesCache';
import { notesKeys } from './notesKeys';
import { readNotesCache } from './useNotesQuery';

export interface NewNoteInput {
  readonly rect: Rect;
  readonly color: NoteColor;
}

export interface NoteActions {
  readonly createNote: (input: NewNoteInput) => NoteId;
  readonly commitRect: (id: NoteId, rect: Rect) => void;
  readonly setText: (id: NoteId, text: string) => void;
  readonly setColor: (id: NoteId, color: NoteColor) => void;
  readonly removeNote: (id: NoteId) => void;
  readonly bringToFront: (id: NoteId) => void;
  readonly sendToBack: (id: NoteId) => void;
}

interface PatchVariables {
  readonly id: NoteId;
  readonly patch: NotePatch;
}

interface Rollback {
  readonly previous: readonly Note[];
}

export const useNoteMutations = (): NoteActions => {
  const queryClient = useQueryClient();

  const create = useMutation({
    mutationFn: async (note: Note): Promise<Note> => toNote(await notesApi.create(toCreateDto(note))),
    onMutate: async (note: Note): Promise<Rollback> => {
      await queryClient.cancelQueries({ queryKey: notesKeys.list() });
      const previous = readNotesCache(queryClient);
      queryClient.setQueryData(notesKeys.list(), upsertNote(previous, note));
      return { previous };
    },
    onSuccess: (created) => {
      queryClient.setQueryData(notesKeys.list(), upsertNote(readNotesCache(queryClient), created));
    },
    onError: (_error, _variables, rollback) => {
      queryClient.setQueryData(notesKeys.list(), rollback?.previous ?? EMPTY_NOTES);
    },
  });

  const patch = useMutation({
    retry: 0,
    mutationFn: async ({ id, patch: fields }: PatchVariables): Promise<Note> =>
      toNote(await notesApi.patch(id, toPatchDto(fields))),
    onMutate: async ({ id, patch: fields }: PatchVariables): Promise<Rollback> => {
      await queryClient.cancelQueries({ queryKey: notesKeys.list() });
      const previous = readNotesCache(queryClient);
      queryClient.setQueryData(notesKeys.list(), patchNote(previous, id, fields));
      return { previous };
    },
    onError: (_error, _variables, rollback) => {
      queryClient.setQueryData(notesKeys.list(), rollback?.previous ?? EMPTY_NOTES);
    },
  });

  const remove = useMutation({
    mutationFn: (id: NoteId): Promise<void> => notesApi.remove(id),
    onMutate: async (id: NoteId): Promise<Rollback> => {
      await queryClient.cancelQueries({ queryKey: notesKeys.list() });
      const previous = readNotesCache(queryClient);
      queryClient.setQueryData(notesKeys.list(), removeNote(previous, id));
      return { previous };
    },
    onError: (_error, _id, rollback) => {
      queryClient.setQueryData(notesKeys.list(), rollback?.previous ?? EMPTY_NOTES);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: notesKeys.list() });
    },
  });

  const createNoteMutate = create.mutate;
  const patchNoteMutate = patch.mutate;
  const removeNoteMutate = remove.mutate;

  return useMemo<NoteActions>(() => {
    const applyPatch = (id: NoteId, fields: NotePatch): void => {
      patchNoteMutate({ id, patch: fields });
    };

    return {
      createNote: ({ rect, color }: NewNoteInput): NoteId => {
        const note: Note = {
          id: crypto.randomUUID() as NoteId,
          rect,
          color,
          text: '',
          z: zAboveAll(readNotesCache(queryClient)),
          updatedAt: Date.now(),
        };
        createNoteMutate(note);
        return note.id;
      },
      commitRect: (id, rect) => {
        applyPatch(id, { rect });
      },
      setText: (id, text) => {
        applyPatch(id, { text });
      },
      setColor: (id, color) => {
        applyPatch(id, { color });
      },
      removeNote: (id) => {
        removeNoteMutate(id);
      },
      bringToFront: (id) => {
        const notes = readNotesCache(queryClient);
        if (isTopmost(notes, id)) {
          return;
        }
        applyPatch(id, { z: zAboveAll(notes) });
      },
      sendToBack: (id) => {
        const notes = readNotesCache(queryClient);
        if (isBottommost(notes, id)) {
          return;
        }
        applyPatch(id, { z: zBelowAll(notes) });
      },
    };
  }, [queryClient, createNoteMutate, patchNoteMutate, removeNoteMutate]);
};
