import { SwatchPicker, type SwatchOption } from '@ui-kit/molecules/SwatchPicker';
import { memo } from 'react';
import { NOTE_COLOR_LABEL, NOTE_COLORS, type NoteColor } from '../../model/note';
import { useNoteContext } from './NoteContext';

export const NOTE_COLOR_OPTIONS: readonly SwatchOption<NoteColor>[] = NOTE_COLORS.map((color) => ({
  value: color,
  label: NOTE_COLOR_LABEL[color],
  color: `var(--note-${color})`,
}));

const NoteColorPickerBase = () => {
  const { note, changeColor } = useNoteContext();

  return (
    <SwatchPicker
      legend="Note colour"
      value={note.color}
      options={NOTE_COLOR_OPTIONS}
      onChange={changeColor}
    />
  );
};

export const NoteColorPicker = memo(NoteColorPickerBase);
