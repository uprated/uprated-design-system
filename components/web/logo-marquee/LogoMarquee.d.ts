/**
 * Full-bleed client marquee from the live site: white, edge mask at 4% / 96%, 128px
 * rows, clamp(48,5vw,88) gaps, 40s linear loop that pauses on hover. No label, no rules.
 * Until logo files exist, names render as stand-in wordmarks (a small geometric mark
 * plus a varied type treatment), exactly as the site does today.
 */
export interface LogoMarqueeProps {
  /** Client names, or { src, name } for real logo files. Default: the live client list. */
  logos?: Array<string | { src?: string; name: string }>;
  /** Seconds per loop. Default 40. */
  duration?: number;
  style?: React.CSSProperties;
}

export declare function LogoMarquee(props: LogoMarqueeProps): JSX.Element;
