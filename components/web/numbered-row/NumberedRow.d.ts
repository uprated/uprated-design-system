/**
 * Ruled numbered list from the live site. Opened by a #111 rule (white rule on dark),
 * rows split by #DDD. `lg` = "where brands get stuck": numeral clamp(36,4vw,64), title
 * clamp(26,2.8vw,44), label, from → pill → to line, body. `sm` = risks / report
 * contents: numeral clamp(24,2.2vw,32) in a fixed column, title clamp(22,2.2vw,32),
 * body or "What we do:" fix. Optional 3-pill confidence meter and detail columns
 * (the six leaks).
 */
export interface NumberedRowProps {
  items: Array<{
    n?: string;
    label?: string;
    title: string;
    from?: string;
    to?: string;
    body?: string;
    /** Rendered as "What we do: …". */
    fix?: string;
    /** 0 to 3 filled pills. */
    meter?: number;
    /** Meter label, e.g. "High" or "High on cost". */
    conf?: string;
    details?: Array<{ label: string; text: string }>;
  }>;
  size?: 'lg' | 'sm';
  ground?: 'light' | 'grey' | 'dark' | 'sapphire';
  start?: number;
  style?: React.CSSProperties;
}

export declare function NumberedRow(props: NumberedRowProps): JSX.Element;
