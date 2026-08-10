import { usePointerDrag } from '@lib/pointer';
import { assertNever } from '@lib/types';
import { memo, useCallback, useMemo, useState } from 'react';
import { useNoteActions } from '../../api/NoteActionsContext';
import { useNote } from '../../api/useNotesQuery';
import { useBoardMetrics } from '../../board/BoardMetricsContext';
import { isOverTrash, previewRect, resolveGesture, type Gesture } from '../../model/gesture';
import { isResizeHandle, RESIZE_HANDLES } from '../../model/handles';
import type { Note as NoteModel, NoteColor, NoteId } from '../../model/note';
import { Note, type NoteHandlers } from '../Note';
import { useNoteElement } from '../Note/useNoteElement';
import { useNoteKeyboardControls } from './useNoteKeyboardControls';

const gestureFor = (
  target: EventTarget | null,
  note: NoteModel,
  isEditing: boolean,
): Gesture | null => {
  if (!(target instanceof HTMLElement) || target.closest('button') !== null) {
    return null;
  }

  const handleElement = target.closest('[data-handle]');
  const handle = handleElement instanceof HTMLElement ? handleElement.dataset.handle : undefined;

  if (isResizeHandle(handle)) {
    return { kind: 'resize', id: note.id, start: note.rect, handle };
  }

  if (isEditing && target.closest('[data-drag-handle]') === null) {
    return null;
  }

  return { kind: 'move', id: note.id, start: note.rect };
};

interface LoadedNoteCardProps {
  readonly note: NoteModel;
  readonly autoEdit: boolean;
  readonly onAutoEditConsumed: () => void;
}

const LoadedNoteCard = ({ note, autoEdit, onAutoEditConsumed }: LoadedNoteCardProps) => {
  const actions = useNoteActions();
  const { boardRef, bounds, trash, setTrashState } = useBoardMetrics();

  const element = useNoteElement();
  const [isEditing, setIsEditing] = useState(autoEdit);

  const beginEditing = useCallback((): void => {
    setIsEditing(true);
  }, []);

  const endEditing = useCallback((): void => {
    setIsEditing(false);
    onAutoEditConsumed();
    element.focus();
  }, [element, onAutoEditConsumed]);

  const showArmed = useCallback(
    (armed: boolean): void => {
      element.setArmed(armed);
      setTrashState(armed ? 'armed' : 'active');
    },
    [element, setTrashState],
  );

  const reset = useCallback((): void => {
    element.setDragState(null);
    element.setArmed(false);
    setTrashState('idle');
  }, [element, setTrashState]);

  const dragProps = usePointerDrag<Gesture>(boardRef, {
    onStart: (event) => {
      const gesture = gestureFor(event.target, note, isEditing);
      if (gesture === null) {
        return null;
      }

      element.setDragState(gesture.kind === 'resize' ? 'resizing' : 'dragging');
      setTrashState(gesture.kind === 'move' ? 'active' : 'idle');
      actions.bringToFront(note.id);
      return gesture;
    },

    onMove: (gesture, drag) => {
      element.writeRect(previewRect(gesture, drag, bounds));
      showArmed(gesture.kind === 'move' && isOverTrash(drag.point, trash));
    },

    onEnd: (gesture, drag) => {
      reset();
      const result = resolveGesture(gesture, drag, bounds, trash);

      switch (result.type) {
        case 'commit':
          actions.commitRect(result.id, result.rect);
          return;
        case 'delete':
          actions.removeNote(result.id);
          return;
        case 'create':
        case 'none':
          return;
        default:
          assertNever(result);
      }
    },

    onCancel: () => {
      reset();
      element.writeRect(note.rect);
    },
  });

  const handleKeyDown = useNoteKeyboardControls({
    note,
    bounds,
    isEditing,
    element,
    actions,
    beginEditing,
  });

  const commitText = useCallback(
    (text: string): void => {
      actions.setText(note.id, text);
    },
    [actions, note.id],
  );

  const changeColor = useCallback(
    (color: NoteColor): void => {
      actions.setColor(note.id, color);
    },
    [actions, note.id],
  );

  const remove = useCallback((): void => {
    actions.removeNote(note.id);
  }, [actions, note.id]);

  const handlers = useMemo<NoteHandlers>(
    () => ({
      isEditing,
      dragProps,
      beginEditing,
      endEditing,
      commitText,
      changeColor,
      remove,
      handleKeyDown,
    }),
    [
      beginEditing,
      changeColor,
      commitText,
      endEditing,
      dragProps,
      handleKeyDown,
      isEditing,
      remove,
    ],
  );

  return (
    <Note note={note} noteRef={element.ref} handlers={handlers}>
      <Note.Header>
        <Note.ColorPicker />
        <Note.DeleteButton />
      </Note.Header>
      <Note.Body />
      {RESIZE_HANDLES.map((handle) => (
        <Note.ResizeHandle key={handle} handle={handle} />
      ))}
    </Note>
  );
};

export interface NoteCardProps {
  readonly noteId: NoteId;
  readonly autoEdit: boolean;
  readonly onAutoEditConsumed: () => void;
}

const NoteCardBase = ({ noteId, autoEdit, onAutoEditConsumed }: NoteCardProps) => {
  const note = useNote(noteId);

  if (note === undefined) {
    return null;
  }

  return <LoadedNoteCard note={note} autoEdit={autoEdit} onAutoEditConsumed={onAutoEditConsumed} />;
};

export const NoteCard = memo(NoteCardBase);
