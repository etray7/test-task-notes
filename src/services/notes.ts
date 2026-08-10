import { isRecord } from '@lib/types';
import { ApiError } from './errors';
import { http } from './httpClient';

export interface NoteDto {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly text: string;
  readonly color: string;
  readonly z_index: number;
  readonly updated_at: string;
}

export type CreateNoteDto = Omit<NoteDto, 'updated_at'>;
export type PatchNoteDto = Partial<Omit<NoteDto, 'id' | 'updated_at'>>;

export interface NotesApi {
  readonly list: () => Promise<readonly NoteDto[]>;
  readonly create: (dto: CreateNoteDto) => Promise<NoteDto>;
  readonly patch: (id: string, dto: PatchNoteDto) => Promise<NoteDto>;
  readonly remove: (id: string) => Promise<void>;
}

const NOTES_URL = '/api/notes';

const NOTE_DTO_FIELDS = {
  id: 'string',
  x: 'number',
  y: 'number',
  width: 'number',
  height: 'number',
  text: 'string',
  color: 'string',
  z_index: 'number',
  updated_at: 'string',
} as const satisfies Record<keyof NoteDto, 'string' | 'number'>;

const isNoteDto = (value: unknown): value is NoteDto =>
  isRecord(value) &&
  Object.entries(NOTE_DTO_FIELDS).every(([field, type]) => typeof value[field] === type);

const asNoteDto = (body: unknown): NoteDto => {
  if (!isNoteDto(body)) {
    throw new ApiError('malformed', 'The server returned a note in an unexpected shape.');
  }
  return body;
};

const noteUrl = (id: string): string => `${NOTES_URL}/${encodeURIComponent(id)}`;

export const notesApi: NotesApi = {
  list: async (): Promise<readonly NoteDto[]> => {
    const body: unknown = await http.get(NOTES_URL);
    if (!Array.isArray(body)) {
      throw new ApiError('malformed', 'The server returned an unexpected list of notes.');
    }
    return body.filter(isNoteDto);
  },

  create: async (dto: CreateNoteDto): Promise<NoteDto> => asNoteDto(await http.post(NOTES_URL, dto)),

  patch: async (id: string, dto: PatchNoteDto): Promise<NoteDto> =>
    asNoteDto(await http.patch(noteUrl(id), dto)),

  remove: (id: string): Promise<void> => http.remove(noteUrl(id)),
};
