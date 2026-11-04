/**
 * Pinned horizontal work gallery from the live Home page. On desktop the section pins
 * for 100vh and vertical scroll drives the track sideways; under 1000px it becomes a
 * native snap-scrolling row. Cards: image with drift parallax, left scrim, giant green
 * numeral, tag, client name clamp(40,5.6vw,104), one line, "See the project" + 36×10
 * pill. Counter "01 / 06" and a green progress pill. Ends with a green "All the work" card.
 */
export interface WorkGalleryProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  titleLight?: string;
  items: Array<{ n?: string; client: string; tag?: string; body?: string; href?: string; image?: string; /** Any node to fill the image area, e.g. an <image-slot>. */ slot?: React.ReactNode }>;
  /** Closing green card. null to omit. */
  end?: { bold: string; light: string; cta: string; href?: string } | null;
  style?: React.CSSProperties;
}

export declare function WorkGallery(props: WorkGalleryProps): JSX.Element;
