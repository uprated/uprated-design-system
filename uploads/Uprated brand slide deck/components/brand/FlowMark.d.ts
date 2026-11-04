import * as React from 'react';

/**
 * The flow graphic — the brand's hand-drawn looping line, used as a zoomed-in crop
 * bleeding off a slide corner. Never boxed inside a shape, never laid over the logo.
 * @startingPoint section="Brand" subtitle="The flow graphic, cropped and bleeding" viewport="700x300"
 */
export interface FlowMarkProps {
  /** Which of the two supplied flow paths to draw. */
  path?: 'a' | 'b';
  color?: string;
  /** Viewport size — the window onto the line, not the line's own size. */
  width?: number;
  height?: number;
  /** Zoom. Above ~1.5 the line reads as an abstract crop rather than a squiggle. */
  scale?: number;
  x?: number;
  y?: number;
  /** 1 for the playful treatment, 0.3 for the refined/legible secondary usage. */
  opacity?: number;
  /** true clips the line to the viewport box; default false lets it run free. */
  clip?: boolean;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export declare function FlowMark(props: FlowMarkProps): JSX.Element;
