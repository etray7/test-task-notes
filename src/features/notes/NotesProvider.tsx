import type { ReactNode } from 'react';
import { NoteActionsProvider } from './api/NoteActionsContext';
import { BoardMetricsContext } from './board/BoardMetricsContext';
import { useBoardMetricsValue } from './board/useBoardMetricsValue';

export interface NotesProviderProps {
  readonly children: ReactNode;
}

export const NotesProvider = ({ children }: NotesProviderProps) => {
  const metrics = useBoardMetricsValue();

  return (
    <BoardMetricsContext value={metrics}>
      <NoteActionsProvider>
        {children}
      </NoteActionsProvider>
    </BoardMetricsContext>
  );
};
