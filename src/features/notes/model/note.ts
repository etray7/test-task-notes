import type { Rect } from '@lib/geometry';
import type { Brand } from '@lib/types';

export type NoteId = Brand<string, 'NoteId'>;

export const NOTE_COLORS = ['lemon', 'mint', 'sky', 'coral', 'lilac'] as const;

export type NoteColor = (typeof NOTE_COLORS)[number];

export const DEFAULT_NOTE_COLOR: NoteColor = 'lemon';

export const isNoteColor = (value: string): value is NoteColor =>
  (NOTE_COLORS as readonly string[]).includes(value);

export interface Note {
  readonly id: NoteId;
  readonly rect: Rect;
  readonly text: string;
  readonly color: NoteColor;
  readonly z: number;
  readonly updatedAt: number;
}

export type NoteFields = Pick<Note, 'rect' | 'text' | 'color' | 'z'>;

export type NotePatch = Readonly<Partial<NoteFields>>;

export type NoteDraft = Readonly<Pick<Note, 'rect' | 'text' | 'color' | 'z'>>;

export const NOTE_COLOR_LABEL: Readonly<Record<NoteColor, string>> = {
  lemon: 'Lemon',
  mint: 'Mint',
  sky: 'Sky',
  coral: 'Coral',
  lilac: 'Lilac',
};

export const noteAccessibleName = (note: Note): string => {
  const firstLine = note.text.trim().split('\n')[0] ?? '';
  return firstLine.length > 0 ? `Note: ${firstLine}` : 'Empty note';
};
