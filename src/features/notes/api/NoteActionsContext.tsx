import { createStrictContext } from '@lib/react';
import type { ReactNode } from 'react';
import { useNoteMutations, type NoteActions } from './useNoteMutations';

const [NoteActionsContext, useNoteActions] = createStrictContext<NoteActions>('NoteActions');

export { useNoteActions };

export interface NoteActionsProviderProps {
  readonly children: ReactNode;
}

export const NoteActionsProvider = ({ children }: NoteActionsProviderProps) => {
  const actions = useNoteMutations();

  return <NoteActionsContext value={actions}>{children}</NoteActionsContext>;
};

export { NoteActionsContext };
