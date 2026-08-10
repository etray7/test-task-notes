import { isRecord } from '@lib/types';
import { ApiError, type ApiErrorKind } from './errors';

const ERROR_KIND_BY_STATUS: Readonly<Record<number, ApiErrorKind>> = {
  400: 'malformed',
  404: 'not_found',
  409: 'conflict',
};

const JSON_HEADERS = { 'Content-Type': 'application/json' };

const requestInit = (method: string, body?: unknown): RequestInit => {
  if (body === undefined) {
    return { method };
  }

  return { method, headers: JSON_HEADERS, body: JSON.stringify(body) };
};

const readMessage = (body: unknown, fallback: string): string => {
  if (isRecord(body) && typeof body.message === 'string') {
    return body.message;
  }

  return fallback;
};

const errorFrom = async (response: Response): Promise<ApiError> => {
  const body: unknown = await response.json().catch(() => null);
  const kind = ERROR_KIND_BY_STATUS[response.status] ?? 'unavailable';
  const message = readMessage(body, response.statusText);

  return new ApiError(kind, message);
};

const send = async (method: string, url: string, body?: unknown): Promise<Response> => {
  const response = await fetch(url, requestInit(method, body)).catch(() => {
    throw new ApiError('unavailable', 'The service is unreachable.');
  });

  if (!response.ok) {
    throw await errorFrom(response);
  }

  return response;
};

const requestJson = async (method: string, url: string, body?: unknown): Promise<unknown> =>
  (await send(method, url, body)).json();

export const http = {
  get: (url: string): Promise<unknown> => requestJson('GET', url),
  post: (url: string, body: unknown): Promise<unknown> => requestJson('POST', url, body),
  patch: (url: string, body: unknown): Promise<unknown> => requestJson('PATCH', url, body),
  remove: async (url: string): Promise<void> => {
    await send('DELETE', url);
  },
};
