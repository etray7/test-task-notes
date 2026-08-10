import express, { type NextFunction, type Request, type Response } from 'express';
import { find, insert, list, load, remove, update, type NoteRow } from './store.ts';

const PORT = Number(process.env.PORT ?? 3001);
const LATENCY_MS = Number(process.env.API_LATENCY_MS ?? 120);
const FAILURE_RATE = Number(process.env.API_FAILURE_RATE ?? 0);

const ROW_FIELDS = {
  id: 'string',
  x: 'number',
  y: 'number',
  width: 'number',
  height: 'number',
  text: 'string',
  color: 'string',
  z_index: 'number',
} as const satisfies Record<keyof Omit<NoteRow, 'updated_at'>, 'string' | 'number'>;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isCreateBody = (value: unknown): value is Omit<NoteRow, 'updated_at'> =>
  isRecord(value) &&
  Object.entries(ROW_FIELDS).every(([field, type]) => typeof value[field] === type);

const isPatchBody = (value: unknown): value is Partial<NoteRow> =>
  isRecord(value) &&
  Object.entries(value).every(
    ([field, entry]) => field in ROW_FIELDS && typeof entry === ROW_FIELDS[field as keyof typeof ROW_FIELDS],
  );

const fail = (res: Response, status: number, error: string, message: string): void => {
  res.status(status).json({ error, message });
};

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const app = express();
app.use(express.json());

app.use('/api', (req: Request, _res: Response, next: NextFunction) => {
  process.stdout.write(`${req.method} ${req.originalUrl}\n`);
  next();
});

app.use('/api', (_req: Request, res: Response, next: NextFunction) => {
  void (async () => {
    await delay(LATENCY_MS);
    if (Math.random() < FAILURE_RATE) {
      fail(res, 503, 'unavailable', 'The request failed. Please retry.');
      return;
    }
    next();
  })();
});

app.get('/api/notes', (_req: Request, res: Response) => {
  res.json(list());
});

app.post('/api/notes', (req: Request, res: Response) => {
  void (async () => {
    if (!isCreateBody(req.body)) {
      fail(res, 400, 'malformed', 'The note payload is not a valid note.');
      return;
    }
    if (find(req.body.id) !== undefined) {
      fail(res, 409, 'conflict', `Note "${req.body.id}" already exists.`);
      return;
    }
    const created = await insert({ ...req.body, updated_at: new Date().toISOString() });
    res.status(201).json(created);
  })();
});

app.patch('/api/notes/:id', (req: Request<{ id: string }>, res: Response) => {
  void (async () => {
    const { id } = req.params;
    if (find(id) === undefined) {
      fail(res, 404, 'not_found', `Note "${id}" does not exist.`);
      return;
    }
    if (!isPatchBody(req.body)) {
      fail(res, 400, 'malformed', 'The patch payload contains unknown fields.');
      return;
    }
    const updated = await update(id, { ...req.body, updated_at: new Date().toISOString() });
    res.json(updated);
  })();
});

app.delete('/api/notes/:id', (req: Request<{ id: string }>, res: Response) => {
  void (async () => {
    const { id } = req.params;
    if (find(id) === undefined) {
      fail(res, 404, 'not_found', `Note "${id}" does not exist.`);
      return;
    }
    await remove(id);
    res.status(204).end();
  })();
});

await load();

app.listen(PORT, () => {
  process.stdout.write(`Notes API listening on http://localhost:${PORT}/api/notes\n`);
});
