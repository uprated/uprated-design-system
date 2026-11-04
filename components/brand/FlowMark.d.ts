import * as React from 'react';

/**
 * The flow graphic — the brand's hand-drawn looping line. Always BIG and always
 * running off the frame: it is sized from the container's height (never a pixel
 * width) so it is taller than the frame and both ends of the line fall off the top
 * and bottom edges — you never see where the line starts or stops. Never small,
 * never tucked into a corner, never clipped or masked into a shape, never stretched,
 * never under the logo. Parent must be position: relative/absolute with overflow: hidden.
 */
export interface FlowMarkProps {
  /** Which supplied flow path to draw. 'c' is accepted (live site) and draws path a. */
  path?: 'a' | 'b' | 'c';
  /** Fill mode (live website): pass "100%" and size a positioned wrapper instead —
   *  top:-15%; height:130%; aspect-ratio:886/942; transform:translateX(15–52%). */
  width?: number | string;
  height?: number | string;
  /** Stroke colour. Electric green on dark grounds; black on light. */
  color?: string;
  /** Which edge it bleeds off horizontally. */
  side?: 'right' | 'left';
  /** Fraction of the mark's own width pushed past that side edge (0–0.5). Default 0.3. */
  bleed?: number;
  /** How far past the top and bottom edges the ends sit, as a fraction of frame height. Min 0.1, default 0.15. */
  overrun?: number;
  /** 1 for the playful treatment, 0.3 for the refined one. Nothing between. */
  opacity?: number;
  /** Line weight in path units. 60 in the supplied artwork. */
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export declare function FlowMark(props: FlowMarkProps): JSX.Element;
