/**
 * Sticky site navigation, as on the live site. Black bar: wordmark left (clamp 48–80px),
 * Services trigger with a rotating chevron, Work / Sectors / About in 13px Bold caps,
 * and a green "Let's chat" Button sm. Opening Services inverts the bar to white
 * (380ms), cross-fades the logo masters and reveals a four-column mega menu (clip-path,
 * 420ms) with the current page in sapphire Bold plus a 22×8 pill. No bottom border.
 * Under 1000px: "Menu" with two green bars that cross into an X; a black panel below
 * the bar with accordion groups and the current page in green.
 */
export interface SiteNavProps {
  /** Label of the current page (matched against mega-menu link labels). */
  current?: string;
  /** Mega-menu columns. Defaults to the live sitemap. */
  groups?: Array<{ title: string; href?: string; links: Array<{ label: string; href?: string }> }>;
  /** Links after Services. Default Work, Sectors, About. */
  links?: Array<{ label: string; href?: string }>;
  /** Green Button sm at the right. Pass null to hide. */
  cta?: { label: string; href: string } | null;
  logoLight?: string;
  logoDark?: string;
  homeHref?: string;
  /** Default true. In a Design Component, also put position:sticky on the x-import mount. */
  sticky?: boolean;
  /** Start with the mega menu open (specimens only). */
  defaultOpen?: boolean;
  style?: React.CSSProperties;
}

export declare function SiteNav(props: SiteNavProps): JSX.Element;
