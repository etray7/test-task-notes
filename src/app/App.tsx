import { ErrorBoundary } from '@lib/react';
import { RouterProvider } from 'react-router';
import { AppProviders } from './AppProviders';
import { FatalErrorScreen } from './FatalErrorScreen';
import { reportError } from './reportError';
import { router } from './router';

export const App = () => (
  <AppProviders>
    <ErrorBoundary onError={reportError} fallback={({ error }) => <FatalErrorScreen error={error} />}>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </AppProviders>
);
