import { memo } from 'react';
import { useNoteIds } from '../../api/useNotesQuery';
import type { NoteId } from '../../model/note';
import { NoteCard } from '../NoteCard';

export interface NoteLayerProps {
  readonly autoEditId: NoteId | null;
  readonly onAutoEditConsumed: () => void;
}

const NoteLayerBase = ({ autoEditId, onAutoEditConsumed }: NoteLayerProps) => {
  const noteIds = useNoteIds();

  return (
    <>
      {noteIds.map((noteId) => (
        <NoteCard
          key={noteId}
          noteId={noteId}
          autoEdit={noteId === autoEditId}
          onAutoEditConsumed={onAutoEditConsumed}
        />
      ))}
    </>
  );
};

export const NoteLayer = memo(NoteLayerBase);
