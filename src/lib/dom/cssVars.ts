import type { CSSProperties } from 'react';

export type CssVarName = `--${string}`;

export type CssVars = Readonly<Record<CssVarName, string | number>>;

export type StyleWithVars = CSSProperties & Partial<Record<CssVarName, string | number>>;

export const setCssVars = (element: HTMLElement, vars: CssVars): void => {
  for (const [name, value] of Object.entries(vars)) {
    element.style.setProperty(name, String(value));
  }
};
