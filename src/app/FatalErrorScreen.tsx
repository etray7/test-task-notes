import { toUserMessage } from '@services/errors';
import { ErrorPanel } from '@ui-kit/molecules/ErrorPanel';
import { CenteredLayout } from '@templates/CenteredLayout';

export interface FatalErrorScreenProps {
  readonly error: Error;
}

export const FatalErrorScreen = ({ error }: FatalErrorScreenProps) => (
  <CenteredLayout>
    <ErrorPanel
      title="Sticky Notes could not start"
      message={toUserMessage(error)}
      retryLabel="Reload the page"
      onRetry={() => {
        globalThis.location.reload();
      }}
    />
  </CenteredLayout>
);
