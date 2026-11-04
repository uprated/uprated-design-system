/**
 * Thin band of outline pills under a sub-service hero ("We move brands from", "The
 * stack we build on"): caps label, then 40px-high inset-outline pills, Bold 15.
 */
export interface PillStripProps {
  label?: string;
  items: string[];
  ground?: 'dark' | 'light';
  style?: React.CSSProperties;
}

export declare function PillStrip(props: PillStripProps): JSX.Element;
