/**
 * Live-site split: heading block pinned left (sticky, top 140px), numbered list or any
 * content scrolling right, on repeat(auto-fit, minmax(min(100%,440px),1fr)). Stacks
 * naturally on narrow screens. Wrap in a section with the container padding.
 */
export interface StickySplitProps {
  eyebrow?: string;
  title?: string | string[];
  titleLight?: string;
  intro?: string;
  /** Rendered with NumberedRow at `size`. */
  items?: Array<{ title: string; label?: string; from?: string; to?: string; body?: string; fix?: string }>;
  /** lg = Home "where brands get stuck" (heading clamp(40,4.8vw,80)); sm = risks / contents. */
  size?: 'lg' | 'sm';
  /** Sticky offset. 140 on service pages, 150 on Home. */
  top?: number;
  children?: React.ReactNode;
  ground?: 'light' | 'grey' | 'sapphire' | 'dark';
  style?: React.CSSProperties;
}

export declare function StickySplit(props: StickySplitProps): JSX.Element;
