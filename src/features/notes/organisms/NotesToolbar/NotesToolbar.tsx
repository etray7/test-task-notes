import { Button } from '@ui-kit/atoms/Button';
import { NumberField } from '@ui-kit/atoms/NumberField';
import { Text } from '@ui-kit/atoms/Text';
import { SegmentedControl, type SegmentOption } from '@ui-kit/molecules/SegmentedControl';
import { SwatchPicker, type SwatchOption } from '@ui-kit/molecules/SwatchPicker';
import { Toolbar } from '@ui-kit/molecules/Toolbar';
import { memo, useCallback, useState } from 'react';
import { useNoteActions } from '../../api/NoteActionsContext';
import { useNotesStatus } from '../../api/useNotesQuery';
import { useBoardMetrics } from '../../board/BoardMetricsContext';
import { NOTE_COLOR_LABEL, NOTE_COLORS, type NoteColor } from '../../model/note';
import { NEW_NOTE_ORIGIN, NOTE_MIN_SIZE, noteLimits } from '../../model/noteConstraints';
import { containRect } from '../../model/noteGeometry';
import { NOTE_SIZE_PRESETS, presetSizeOf } from '../../model/presets';

const COLOR_OPTIONS: readonly SwatchOption<NoteColor>[] = NOTE_COLORS.map((color) => ({
  value: color,
  label: NOTE_COLOR_LABEL[color],
  color: `var(--note-${color})`,
}));

const PRESET_OPTIONS: readonly SegmentOption<string>[] = NOTE_SIZE_PRESETS.map((preset) => ({
  value: preset.id,
  label: preset.label,
  title: `${preset.label} — ${preset.size.width} by ${preset.size.height}`,
}));

export interface NotesToolbarProps {
  readonly presetId: string;
  readonly color: NoteColor;
  readonly onPresetChange: (presetId: string) => void;
  readonly onColorChange: (color: NoteColor) => void;
}

const NotesToolbarBase = ({
  presetId,
  color,
  onPresetChange,
  onColorChange,
}: NotesToolbarProps) => {
  const actions = useNoteActions();
  const { bounds } = useBoardMetrics();
  const { count } = useNotesStatus();

  const preset = presetSizeOf(presetId);
  const [width, setWidth] = useState(preset.width);
  const [height, setHeight] = useState(preset.height);
  const [x, setX] = useState(NEW_NOTE_ORIGIN.x);
  const [y, setY] = useState(NEW_NOTE_ORIGIN.y);

  const addExactNote = useCallback((): void => {
    const limits = noteLimits(bounds);
    const size = {
      width: Math.max(limits.min.width, Math.min(width, limits.max.width)),
      height: Math.max(limits.min.height, Math.min(height, limits.max.height)),
    };
    const rect = containRect({ x, y, ...size }, bounds);

    actions.createNote({ rect, color });
  }, [actions, bounds, color, height, width, x, y]);

  return (
    <Toolbar label="Board controls">
      <Toolbar.Group label="Size">
        <SegmentedControl
          legend="Preset note size"
          value={presetId}
          options={PRESET_OPTIONS}
          onChange={onPresetChange}
        />
      </Toolbar.Group>

      <Toolbar.Group label="Colour">
        <SwatchPicker
          legend="New note colour"
          value={color}
          options={COLOR_OPTIONS}
          onChange={onColorChange}
        />
      </Toolbar.Group>

      <Toolbar.Divider />

      <Toolbar.Group label="Exact note">
        <NumberField label="W" value={width} min={NOTE_MIN_SIZE.width} onValueChange={setWidth} />
        <NumberField label="H" value={height} min={NOTE_MIN_SIZE.height} onValueChange={setHeight} />
        <NumberField label="X" value={x} min={0} onValueChange={setX} />
        <NumberField label="Y" value={y} min={0} onValueChange={setY} />
        <Button variant="primary" onClick={addExactNote}>
          Add note
        </Button>
      </Toolbar.Group>

      <Toolbar.Spacer />

      <Toolbar.Group>
        <Text as="span" size="sm" tone="muted">
          {count === 1 ? '1 note' : `${count} notes`}
        </Text>
      </Toolbar.Group>
    </Toolbar>
  );
};

export const NotesToolbar = memo(NotesToolbarBase);
