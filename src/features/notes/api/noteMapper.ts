import { ApiError } from '@services/errors';
import type { CreateNoteDto, NoteDto, PatchNoteDto } from '@services/notes';
import { isNoteColor, type Note, type NoteId, type NotePatch } from '../model/note';

export const toNote = (dto: NoteDto): Note => {
  if (!isNoteColor(dto.color)) {
    throw new ApiError('malformed', `Note "${dto.id}" has an unknown colour "${dto.color}".`);
  }

  return {
    id: dto.id as NoteId,
    rect: { x: dto.x, y: dto.y, width: dto.width, height: dto.height },
    text: dto.text,
    color: dto.color,
    z: dto.z_index,
    updatedAt: Date.parse(dto.updated_at),
  };
};

export const toNotes = (dtos: readonly NoteDto[]): readonly Note[] => dtos.map(toNote);

export const toCreateDto = (note: Note): CreateNoteDto => ({
  id: note.id,
  x: note.rect.x,
  y: note.rect.y,
  width: note.rect.width,
  height: note.rect.height,
  text: note.text,
  color: note.color,
  z_index: note.z,
});

export const toPatchDto = (patch: NotePatch): PatchNoteDto => ({
  ...(patch.rect === undefined
    ? {}
    : {
        x: patch.rect.x,
        y: patch.rect.y,
        width: patch.rect.width,
        height: patch.rect.height,
      }),
  ...(patch.text === undefined ? {} : { text: patch.text }),
  ...(patch.color === undefined ? {} : { color: patch.color }),
  ...(patch.z === undefined ? {} : { z_index: patch.z }),
});
