import type { Size } from '@lib/geometry';

export interface NoteSizePreset {
  readonly id: string;
  readonly label: string;
  readonly size: Size;
}

const DEFAULT_PRESET: NoteSizePreset = {
  id: 'medium',
  label: 'M',
  size: { width: 220, height: 200 },
};

export const NOTE_SIZE_PRESETS: readonly NoteSizePreset[] = [
  { id: 'small', label: 'S', size: { width: 160, height: 160 } },
  DEFAULT_PRESET,
  { id: 'large', label: 'L', size: { width: 300, height: 240 } },
];

export const DEFAULT_PRESET_ID = DEFAULT_PRESET.id;

export const presetSizeOf = (presetId: string): Size =>
  NOTE_SIZE_PRESETS.find((preset) => preset.id === presetId)?.size ?? DEFAULT_PRESET.size;
