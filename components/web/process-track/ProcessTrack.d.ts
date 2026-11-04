/**
 * Process steps from the live site. `marker` (on black): 44×10 green pill and hairline,
 * 64px green numeral, 26px uppercase title, 17px body. `ruled` (on white): #111 top
 * rule, clamp(48,5vw,84) sapphire numeral, clamp(22,1.9vw,28) title.
 * Columns: auto (auto-fit 200px, e.g. five phases), 6 (6 → 3 → 1 at 1200 / 640),
 * 4 (4 → 2 → 1 at 1100 / 640).
 */
export interface ProcessTrackProps {
  steps: Array<{ n?: string; title: string; body?: string }>;
  columns?: 'auto' | 4 | 6;
  /** Defaults to marker on dark, ruled otherwise. */
  variant?: 'marker' | 'ruled';
  ground?: 'dark' | 'light';
  style?: React.CSSProperties;
}

export declare function ProcessTrack(props: ProcessTrackProps): JSX.Element;
