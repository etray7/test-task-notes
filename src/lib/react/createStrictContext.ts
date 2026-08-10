import { createContext, useContext, type Context } from 'react';

export const createStrictContext = <TValue,>(
  displayName: string,
): readonly [Context<TValue | null>, () => TValue] => {
  const StrictContext = createContext<TValue | null>(null);
  StrictContext.displayName = displayName;

  const useStrictContext = (): TValue => {
    const value = useContext(StrictContext);
    if (value === null) {
      throw new Error(`${displayName} was used outside of its provider.`);
    }
    return value;
  };

  return [StrictContext, useStrictContext] as const;
};
