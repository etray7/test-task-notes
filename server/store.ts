import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export interface NoteRow {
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

const DATA_DIR = join(dirname(fileURLToPath(import.meta.url)), 'data');
const DATA_FILE = join(DATA_DIR, 'notes.json');
const EPOCH = new Date(0).toISOString();

const seed = (): NoteRow[] => [
  {
    id: 'seed-welcome',
    x: 96,
    y: 112,
    width: 240,
    height: 200,
    text: 'Drag on the board to draw a new note.',
    color: 'lemon',
    z_index: 1,
    updated_at: EPOCH,
  },
  {
    id: 'seed-resize',
    x: 384,
    y: 176,
    width: 220,
    height: 180,
    text: 'Grab an edge or a corner to resize me.',
    color: 'mint',
    z_index: 2,
    updated_at: EPOCH,
  },
  {
    id: 'seed-trash',
    x: 648,
    y: 128,
    width: 220,
    height: 180,
    text: 'Drop a note on the bin to delete it.',
    color: 'sky',
    z_index: 3,
    updated_at: EPOCH,
  },
];

let rows: NoteRow[] = [];

export const load = async (): Promise<void> => {
  try {
    const raw = await readFile(DATA_FILE, 'utf8');
    const parsed: unknown = JSON.parse(raw);
    rows = Array.isArray(parsed) ? (parsed as NoteRow[]) : seed();
  } catch {
    rows = seed();
    await persist();
  }
};

const persist = async (): Promise<void> => {
  await mkdir(DATA_DIR, { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(rows, null, 2), 'utf8');
};

export const list = (): readonly NoteRow[] => rows;

export const find = (id: string): NoteRow | undefined => rows.find((row) => row.id === id);

export const insert = async (row: NoteRow): Promise<NoteRow> => {
  rows = [...rows, row];
  await persist();
  return row;
};

export const update = async (id: string, patch: Partial<NoteRow>): Promise<NoteRow> => {
  const updated = { ...find(id), ...patch, id } as NoteRow;
  rows = rows.map((row) => (row.id === id ? updated : row));
  await persist();
  return updated;
};

export const remove = async (id: string): Promise<void> => {
  rows = rows.filter((row) => row.id !== id);
  await persist();
};
