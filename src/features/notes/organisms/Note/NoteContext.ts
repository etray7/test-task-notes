import { createStrictContext } from '@lib/react';
import type { DragProps } from '@lib/pointer';
import type { KeyboardEvent } from 'react';
import type { Note, NoteColor } from '../../model/note';

export interface NoteContextValue {
  readonly note: Note;
  readonly isEditing: boolean;
  readonly dragProps: DragProps;
  readonly beginEditing: () => void;
  readonly endEditing: () => void;
  readonly commitText: (text: string) => void;
  readonly changeColor: (color: NoteColor) => void;
  readonly remove: () => void;
  readonly handleKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

const [NoteContext, useNoteContext] = createStrictContext<NoteContextValue>('Note');

export { NoteContext, useNoteContext };
