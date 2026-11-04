import * as React from 'react';

/**
 * An oversized result figure with a caption — the brand's proof device on case-study slides.
 * @startingPoint section="Brand" subtitle="Oversized result figures with captions" viewport="700x240"
 */
export interface StatFigureProps {
  /** The number as written, including sign and unit: "+63%", "$6", "+200". */
  value: string;
  label?: string;
  children?: React.ReactNode;
  ground?: 'light' | 'dark';
  accent?: string;
  /** Figure size in px. 96 on dark case studies, 120 on light. */
  size?: number;
  /** 800 (ExtraBold) by default; 300 sets the figure in Light for a quieter treatment. */
  weight?: 300 | 800;
  style?: React.CSSProperties;
}

export declare function StatFigure(props: StatFigureProps): JSX.Element;
