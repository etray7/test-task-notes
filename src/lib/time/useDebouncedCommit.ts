import { useCallback, useEffect, useRef } from 'react';

export interface DebouncedCommit<TValue> {
  readonly schedule: (value: TValue) => void;
  readonly flush: () => void;
}

export const useDebouncedCommit = <TValue,>(
  commit: (value: TValue) => void,
  delayMs: number,
): DebouncedCommit<TValue> => {
  const latest = useRef(commit);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const pending = useRef<TValue | undefined>(undefined);

  useEffect(() => {
    latest.current = commit;
  });

  const flush = useCallback((): void => {
    clearTimeout(timer.current);
    const value = pending.current;
    pending.current = undefined;
    if (value !== undefined) {
      latest.current(value);
    }
  }, []);

  const schedule = useCallback(
    (value: TValue): void => {
      pending.current = value;
      clearTimeout(timer.current);
      timer.current = setTimeout(flush, delayMs);
    },
    [delayMs, flush],
  );

  useEffect(() => flush, [flush]);

  return { schedule, flush };
};
