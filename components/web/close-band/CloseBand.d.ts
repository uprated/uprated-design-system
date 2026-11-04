/**
 * Green closing band from the live site: black flow graphic (path a, wrapper
 * translateX 38%) running off the right, H2 clamp(52,8vw,140). The Light second line
 * can rotate every 2.6s (out up 420ms, in from below 520ms). Optional two-way choice
 * tiles: inset 1px black outline, "I need" Light + word ExtraBold, line, CTA with a
 * 36×10 pill; hover fills black with green type (320ms).
 */
export interface CloseBandProps {
  id?: string;
  /** ExtraBold first line. */
  title?: string;
  /** Rotating Light phrases. Pass [] to use titleLight. */
  rotate?: string[];
  titleLight?: string;
  choicesLabel?: string;
  choices?: Array<{ lead?: string; word: string; line: string; cta: string; href?: string }>;
  /** 1 playful, 0.3 refined. */
  flowOpacity?: number;
  style?: React.CSSProperties;
}

export declare function CloseBand(props: CloseBandProps): JSX.Element;
