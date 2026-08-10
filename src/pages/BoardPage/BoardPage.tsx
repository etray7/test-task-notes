import {
  DEFAULT_NOTE_COLOR,
  DEFAULT_PRESET_ID,
  NotesBoard,
  NotesProvider,
  NotesToolbar,
  presetSizeOf,
  useNotesStatus,
  type NoteColor,
} from '@features/notes';
import { cx } from '@lib/dom';
import { ErrorBoundary } from '@lib/react';
import { BoardLayout } from '@templates/BoardLayout';
import { Spinner } from '@ui-kit/atoms/Spinner';
import { ErrorPanel } from '@ui-kit/molecules/ErrorPanel';
import { useMemo, useState } from 'react';
import styles from './BoardPage.module.css';

const BoardSurface = () => {
  const [presetId, setPresetId] = useState(DEFAULT_PRESET_ID);
  const [color, setColor] = useState<NoteColor>(DEFAULT_NOTE_COLOR);
  const { isPending, isError, errorMessage, retry } = useNotesStatus();

  const presetSize = useMemo(() => presetSizeOf(presetId), [presetId]);

  return (
    <BoardLayout
      toolbar={
        <NotesToolbar
          presetId={presetId}
          color={color}
          onPresetChange={setPresetId}
          onColorChange={setColor}
        />
      }
    >
      {isError && (
        <div className={cx(styles.state)}>
          <ErrorPanel
            title="The notes could not be loaded"
            message={errorMessage ?? 'Please try again.'}
            onRetry={retry}
          />
        </div>
      )}
      {isPending && (
        <div className={cx(styles.state)}>
          <Spinner label="Loading notes" />
        </div>
      )}
      <ErrorBoundary
        fallback={({ error, reset }) => (
          <div className={cx(styles.state)}>
            <ErrorPanel title="The board stopped responding" message={error.message} onRetry={reset} />
          </div>
        )}
      >
        <NotesBoard draftColor={color} presetSize={presetSize} />
      </ErrorBoundary>
    </BoardLayout>
  );
};

export const BoardPage = () => (
  <NotesProvider>
    <BoardSurface />
  </NotesProvider>
);
