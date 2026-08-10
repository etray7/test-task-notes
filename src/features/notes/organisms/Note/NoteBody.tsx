import { cx } from '@lib/dom';
import { useDebouncedCommit } from '@lib/time';
import { AutoGrowTextArea } from '@ui-kit/atoms/AutoGrowTextArea';
import { memo, useEffect, useRef, type KeyboardEvent } from 'react';
import { useNoteContext } from './NoteContext';
import styles from './Note.module.css';

const TEXT_COMMIT_DELAY_MS = 300;

const NoteBodyBase = () => {
  const { note, isEditing, commitText, endEditing } = useNoteContext();
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const debounced = useDebouncedCommit(commitText, TEXT_COMMIT_DELAY_MS);

  useEffect(() => {
    if (isEditing) {
      textAreaRef.current?.focus();
    }
  }, [isEditing]);

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>): void => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      debounced.flush();
      endEditing();
    }
  };

  return (
    <div className={cx(styles.body)}>
      <AutoGrowTextArea
        ref={textAreaRef}
        key={note.id}
        label="Note text"
        defaultValue={note.text}
        placeholder={isEditing ? 'Type your note' : ''}
        readOnly={!isEditing}
        onValueChange={debounced.schedule}
        onBlur={debounced.flush}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
};

export const NoteBody = memo(NoteBodyBase);
