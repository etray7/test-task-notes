import { cx } from '@lib/dom';
import type { Size } from '@lib/geometry';
import { usePointerDrag } from '@lib/pointer';
import { assertNever } from '@lib/types';
import { EmptyState } from '@ui-kit/molecules/EmptyState';
import { memo, useCallback, useRef, useState } from 'react';
import { useNoteActions } from '../../api/NoteActionsContext';
import { useNotesStatus } from '../../api/useNotesQuery';
import { useBoardMetrics } from '../../board/BoardMetricsContext';
import { previewRect, resolveGesture, type Gesture } from '../../model/gesture';
import type { NoteColor, NoteId } from '../../model/note';
import { CreationGhost, hideGhost, showGhost } from '../CreationGhost';
import { NoteLayer } from '../NoteLayer';
import { TrashZone } from '../TrashZone';
import styles from './NotesBoard.module.css';

export interface NotesBoardProps {
  readonly draftColor: NoteColor;
  readonly presetSize: Size;
}

const NotesBoardBase = ({ draftColor, presetSize }: NotesBoardProps) => {
  const { boardRef, bounds, trash } = useBoardMetrics();
  const actions = useNoteActions();
  const { count } = useNotesStatus();

  const ghostRef = useRef<HTMLDivElement | null>(null);
  const [autoEditId, setAutoEditId] = useState<NoteId | null>(null);

  const clearAutoEdit = useCallback((): void => {
    setAutoEditId(null);
  }, []);

  const dragProps = usePointerDrag<Gesture>(boardRef, {
    onStart: (event) =>
      event.target === event.currentTarget
        ? { kind: 'create', color: draftColor, presetSize }
        : null,

    onMove: (gesture, drag) => {
      showGhost(ghostRef.current, previewRect(gesture, drag, bounds), draftColor);
    },

    onEnd: (gesture, drag) => {
      hideGhost(ghostRef.current);
      const result = resolveGesture(gesture, drag, bounds, trash);

      switch (result.type) {
        case 'create':
          setAutoEditId(actions.createNote({ rect: result.rect, color: result.color }));
          return;
        case 'commit':
        case 'delete':
        case 'none':
          return;
        default:
          assertNever(result);
      }
    },

    onCancel: () => {
      hideGhost(ghostRef.current);
    },
  });

  return (
    <div
      ref={boardRef}
      className={cx(styles.board)}
      {...dragProps}
      aria-label="Sticky notes board"
    >
      {count === 0 && (
        <EmptyState
          className={cx(styles.emptyState)}
          title="An empty board"
          description="Drag anywhere to draw a note, or click to drop one in."
        />
      )}
      <NoteLayer autoEditId={autoEditId} onAutoEditConsumed={clearAutoEdit} />
      <CreationGhost ref={ghostRef} />
      <TrashZone />
    </div>
  );
};

export const NotesBoard = memo(NotesBoardBase);
