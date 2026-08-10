import type { ErrorInfo } from 'react';

export const reportError = (error: Error, info?: ErrorInfo): void => {
  globalThis.dispatchEvent(
    new CustomEvent('sticky-notes:error', {
      detail: { message: error.message, componentStack: info?.componentStack ?? '' },
    }),
  );
};
