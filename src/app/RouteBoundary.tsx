import { ErrorBoundary } from '@lib/react';
import { toUserMessage } from '@services/errors';
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { CenteredLayout } from '@templates/CenteredLayout';
import { ErrorPanel } from '@ui-kit/molecules/ErrorPanel';
import { PageSkeleton } from '@ui-kit/molecules/PageSkeleton';
import { Suspense, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { reportError } from './reportError';

export interface RouteBoundaryProps {
  readonly children: ReactNode;
}

export const RouteBoundary = ({ children }: RouteBoundaryProps) => {
  const { pathname } = useLocation();

  return (
    <QueryErrorResetBoundary>
      {({ reset: resetQueries }) => (
        <ErrorBoundary
          resetKey={pathname}
          onError={reportError}
          fallback={({ error, reset }) => (
            <CenteredLayout>
              <ErrorPanel
                title="This page could not be loaded"
                message={toUserMessage(error)}
                onRetry={() => {
                  resetQueries();
                  reset();
                }}
              />
            </CenteredLayout>
          )}
        >
          <Suspense fallback={<PageSkeleton />}>{children}</Suspense>
        </ErrorBoundary>
      )}
    </QueryErrorResetBoundary>
  );
};
