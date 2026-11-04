/**
 * Black lead-magnet band from the live site (Revenue Leak CTA): green eyebrow,
 * two-line H2 clamp(40,5.6vw,96), one short line clamp(18,1.5vw,22), green PillLink lg.
 */
export interface OfferBannerProps {
  eyebrow?: string;
  title?: string;
  titleLight?: string;
  body?: string;
  cta?: string;
  href?: string;
  style?: React.CSSProperties;
}

export declare function OfferBanner(props: OfferBannerProps): JSX.Element;
