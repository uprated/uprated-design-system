/**
 * Black footer from the live site. `grid` (home): wordmark and line, then Bournemouth /
 * New York / Uprated columns on an auto-fit 220px grid. `split` (service pages): wordmark
 * left, a service column (sibling sub-pages) and an Uprated column right. Legal row in
 * 13px Light grey under a hairline.
 */
export interface SiteFooterProps {
  logo?: string;
  tagline?: string;
  /** Item labels may contain "\n" for addresses; items with href render as links. */
  columns?: Array<{ title: string; items: Array<{ label: string; href?: string }> }>;
  layout?: 'grid' | 'split';
  legal?: string;
  legalLinks?: Array<{ label: string; href: string }>;
  style?: React.CSSProperties;
}

export declare function SiteFooter(props: SiteFooterProps): JSX.Element;
