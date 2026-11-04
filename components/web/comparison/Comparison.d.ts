/**
 * Two-column comparison from the live Headless page: header split (eyebrow, H2, honest
 * intro), then side-by-side columns, each opened by a #111 rule with a 44×10 pill
 * marker, a sapphire caps label, an ExtraBold title and a dl of key / value rows.
 */
export interface ComparisonProps {
  eyebrow?: string;
  title: string;
  titleLight?: string;
  intro?: string;
  columns: Array<{ label: string; title: string; marker?: string; rows: Array<{ k: string; v: string }> }>;
  style?: React.CSSProperties;
}

export declare function Comparison(props: ComparisonProps): JSX.Element;
