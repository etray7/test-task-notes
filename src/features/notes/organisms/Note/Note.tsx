import type { MemoExoticComponent } from 'react';
import { NoteBody } from './NoteBody';
import { NoteColorPicker } from './NoteColorPicker';
import { NoteDeleteButton } from './NoteDeleteButton';
import { NoteHeader } from './NoteHeader';
import { NoteResizeHandle } from './NoteResizeHandle';
import { NoteRoot } from './NoteRoot';

type NoteRootComponent = typeof NoteRoot;

interface NoteCompound extends MemoExoticComponent<NoteRootComponent['type']> {
  readonly Header: typeof NoteHeader;
  readonly Body: typeof NoteBody;
  readonly ResizeHandle: typeof NoteResizeHandle;
  readonly ColorPicker: typeof NoteColorPicker;
  readonly DeleteButton: typeof NoteDeleteButton;
}

export const Note: NoteCompound = Object.assign(NoteRoot, {
  Header: NoteHeader,
  Body: NoteBody,
  ResizeHandle: NoteResizeHandle,
  ColorPicker: NoteColorPicker,
  DeleteButton: NoteDeleteButton,
});
