import * as React from 'react';

/**
 * The house marker: a short horizontal pill (44x10, accent colour). Used as breadcrumb
 * separators, process step markers, link arrows and rule centres. Never decoration.
 */
export interface PillMarkerProps {
  /** Fill. Use the ground's accent: green on black, sapphire on white, black on green. */
  color?: string;
  /** Default var(--up-pill-marker-w) = 44px. Scale both dimensions together. */
  width?: number | string;
  /** Default var(--up-pill-marker-h) = 10px. */
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
}

export declare function PillMarker(props: PillMarkerProps): JSX.Element;
