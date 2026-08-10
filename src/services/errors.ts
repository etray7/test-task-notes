export type ApiErrorKind = 'not_found' | 'conflict' | 'malformed' | 'unavailable';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  constructor(kind: ApiErrorKind, message: string) {
    super(message);
    this.name = 'ApiError';
    this.kind = kind;
  }
}

export const isApiError = (value: unknown): value is ApiError => value instanceof ApiError;

export const toUserMessage = (error: unknown): string => {
  if (isApiError(error)) {
    switch (error.kind) {
      case 'not_found':
        return 'That note no longer exists.';
      case 'conflict':
        return 'That note has already been saved.';
      case 'malformed':
        return 'Some saved notes could not be read.';
      case 'unavailable':
        return 'The notes service is unreachable. Please try again.';
    }
  }
  return error instanceof Error ? error.message : 'Something went wrong.';
};
