import type { CSSProperties } from "react";

/** Sets the `--reveal-delay` CSS variable used by the reveal animations. */
export const delay = (seconds: number): CSSProperties =>
  ({ "--reveal-delay": `${seconds}s` }) as unknown as CSSProperties;
