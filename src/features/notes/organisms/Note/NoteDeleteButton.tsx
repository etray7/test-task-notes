import { Icon } from '@ui-kit/atoms/Icon';
import { IconButton } from '@ui-kit/atoms/IconButton';
import { memo } from 'react';
import { useNoteContext } from './NoteContext';

const NoteDeleteButtonBase = () => {
  const { remove } = useNoteContext();

  return (
    <IconButton label="Delete note" tone="onNote" onClick={remove}>
      <Icon.Close size={14} />
    </IconButton>
  );
};

export const NoteDeleteButton = memo(NoteDeleteButtonBase);
