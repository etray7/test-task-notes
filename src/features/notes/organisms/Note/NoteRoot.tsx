import { cx, type StyleWithVars } from '@lib/dom';
import { memo, useMemo, type ReactNode, type Ref } from 'react';
import { noteAccessibleName, type Note } from '../../model/note';
import { NoteContext, type NoteContextValue } from './NoteContext';
import styles from './Note.module.css';

export type NoteHandlers = Omit<NoteContextValue, 'note'>;

export interface NoteRootProps {
  readonly note: Note;
  readonly noteRef: Ref<HTMLElement>;
  readonly handlers: NoteHandlers;
  readonly children: ReactNode;
}

const NoteRootBase = ({ note, noteRef, handlers, children }: NoteRootProps) => {
  const value = useMemo<NoteContextValue>(() => ({ note, ...handlers }), [note, handlers]);

  const style: StyleWithVars = {
    '--note-x': `${note.rect.x}px`,
    '--note-y': `${note.rect.y}px`,
    '--note-w': `${note.rect.width}px`,
    '--note-h': `${note.rect.height}px`,
    '--note-z': note.z,
  };

  return (
    <NoteContext value={value}>
      <article
        ref={noteRef}
        className={cx(styles.note)}
        style={style}
        data-note-id={note.id}
        data-color={note.color}
        data-editing={handlers.isEditing}
        tabIndex={0}
        role="group"
        aria-label={noteAccessibleName(note)}
        draggable={false}
        onDragStart={(e) => { e.preventDefault(); }}
        {...handlers.dragProps}
        onDoubleClick={handlers.beginEditing}
        onKeyDown={handlers.handleKeyDown}
      >
        {children}
      </article>
    </NoteContext>
  );
};

export const NoteRoot = memo(NoteRootBase);
