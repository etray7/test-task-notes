import { setCssVars } from '@lib/dom';
import type { Rect } from '@lib/geometry';
import { useMemo, useRef, type RefObject } from 'react';

export type DragState = 'dragging' | 'resizing';

export interface NoteElement {
  readonly ref: RefObject<HTMLElement | null>;
  readonly writeRect: (rect: Rect) => void;
  readonly setDragState: (state: DragState | null) => void;
  readonly setArmed: (armed: boolean) => void;
  readonly focus: () => void;
}

export const useNoteElement = (): NoteElement => {
  const ref = useRef<HTMLElement | null>(null);

  return useMemo(() => {
    const setFlag = (attribute: string, value: string | null): void => {
      if (value === null) {
        ref.current?.removeAttribute(attribute);
      } else {
        ref.current?.setAttribute(attribute, value);
      }
    };

    return {
      ref,

      writeRect: (rect) => {
        const element = ref.current;
        if (element === null) {
          return;
        }

        setCssVars(element, {
          '--note-x': `${rect.x}px`,
          '--note-y': `${rect.y}px`,
          '--note-w': `${rect.width}px`,
          '--note-h': `${rect.height}px`,
        });
      },

      setDragState: (state) => {
        setFlag('data-drag', state);
      },

      setArmed: (armed) => {
        setFlag('data-armed', armed ? '' : null);
      },

      focus: () => {
        ref.current?.focus();
      },
    };
  }, []);
};
