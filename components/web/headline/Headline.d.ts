/**
 * Mixed-weight uppercase web headline, exactly as the live site sets it: one block span
 * per line, ExtraBold then Light, leading 0.89, tracking 0. Each line clips in with the
 * `lines` entrance.
 */
export interface HeadlineProps {
  /** One entry per line. Strings are ExtraBold; { text, light: true } is Light; color tints one line (e.g. green "Every part."). */
  lines: Array<string | { text: string; light?: boolean; color?: string; nowrap?: boolean }>;
  as?: 'h1' | 'h2' | 'h3' | 'blockquote' | 'p';
  /** h1 clamp(48,7.6vw,128) · h2 clamp(44,6vw,96) · split clamp(44,5.6vw,92) · close clamp(52,8vw,140) · faq clamp(40,4.6vw,76), or any CSS length. */
  size?: 'h1' | 'h2' | 'split' | 'close' | 'faq' | string;
  color?: string;
  anim?: boolean;
  style?: React.CSSProperties;
}

export declare function Headline(props: HeadlineProps): JSX.Element;
