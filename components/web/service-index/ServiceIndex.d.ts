/**
 * Expandable services index on sapphire, from the live Shopify page. Rows: numeral
 * (turns green when open), uppercase title clamp(20,3.4vw,52), and a round toggle
 * (the one circle on the site) that fills green with a black minus when open. Open
 * rows reveal body + green "Explore this service" pill, an outcome line (ExtraBold
 * green + Light) and a numbered "What's included" list. One open at a time.
 */
export interface ServiceIndexProps {
  eyebrow?: string;
  title?: string;
  titleLight?: string;
  intro?: string;
  items: Array<{ n?: string; title: string; body: string; href?: string; outcome?: [string, string]; includes?: string[] }>;
  defaultOpen?: number;
  cta?: string;
  style?: React.CSSProperties;
}

export declare function ServiceIndex(props: ServiceIndexProps): JSX.Element;
