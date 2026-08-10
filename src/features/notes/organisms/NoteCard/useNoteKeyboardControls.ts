import type { Rect, Size } from '@lib/geometry';
import { useDebouncedCommit } from '@lib/time';
import { useCallback, useRef, type KeyboardEvent } from 'react';
import type { NoteActions } from '../../api/useNoteMutations';
import type { Note } from '../../model/note';
import { NUDGE_STEP, NUDGE_STEP_LARGE, noteLimits } from '../../model/noteConstraints';
import { resizeRect, translateRect } from '../../model/noteGeometry';
import type { NoteElement } from '../Note/useNoteElement';

const NUDGE_COMMIT_DELAY_MS = 200;

const ARROW_DELTAS: Readonly<Record<string, { readonly x: number; readonly y: number }>> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

export interface NoteKeyboardOptions {
  readonly note: Note;
  readonly bounds: Size;
  readonly isEditing: boolean;
  readonly element: NoteElement;
  readonly actions: NoteActions;
  readonly beginEditing: () => void;
}

export const useNoteKeyboardControls = ({
  note,
  bounds,
  isEditing,
  element,
  actions,
  beginEditing,
}: NoteKeyboardOptions): ((event: KeyboardEvent<HTMLElement>) => void) => {
  const pendingRectRef = useRef<Rect | null>(null);

  const commit = useCallback(
    (rect: Rect): void => {
      pendingRectRef.current = null;
      actions.commitRect(note.id, rect);
    },
    [actions, note.id],
  );

  const debounced = useDebouncedCommit(commit, NUDGE_COMMIT_DELAY_MS);

  return useCallback(
    (event: KeyboardEvent<HTMLElement>): void => {
      if (isEditing) {
        return;
      }

      const { key, shiftKey, altKey } = event;

      if (key === 'Enter' || key === 'F2') {
        event.preventDefault();
        beginEditing();
        return;
      }

      if (key === 'Delete' || key === 'Backspace') {
        event.preventDefault();
        actions.removeNote(note.id);
        return;
      }

      if (key === ']') {
        event.preventDefault();
        actions.bringToFront(note.id);
        return;
      }

      if (key === '[') {
        event.preventDefault();
        actions.sendToBack(note.id);
        return;
      }

      const direction = ARROW_DELTAS[key];
      if (direction === undefined) {
        return;
      }

      event.preventDefault();
      const step = shiftKey ? NUDGE_STEP_LARGE : NUDGE_STEP;
      const delta = { x: direction.x * step, y: direction.y * step };
      const base = pendingRectRef.current ?? note.rect;
      const next = altKey
        ? resizeRect(base, delta, 'se', noteLimits(bounds), bounds)
        : translateRect(base, delta, bounds);

      pendingRectRef.current = next;
      element.writeRect(next);
      debounced.schedule(next);
    },
    [actions, beginEditing, bounds, debounced, element, isEditing, note.id, note.rect],
  );
};
