import * as React from 'react';

/** Wide-tracked uppercase micro-label: wayfinding rails, eyebrows, column headers. */
export interface SectionLabelProps {
  children?: React.ReactNode;
  ground?: 'light' | 'dark';
  /** Override colour — use var(--up-green) for an accent eyebrow. */
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}

export declare function SectionLabel(props: SectionLabelProps): JSX.Element;
