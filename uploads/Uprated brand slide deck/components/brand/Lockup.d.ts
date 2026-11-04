import * as React from 'react';

/**
 * The Uprated wordmark. White on dark grounds, black on light and bright grounds.
 * Never recoloured, stretched or laid over the flow graphic.
 */
export interface LockupProps {
  /** Ground it sits on — picks the white or black master. */
  ground?: 'dark' | 'light';
  /** Rendered height in px. Digital minimum is 140px wide; do not go below it. */
  height?: number;
  /** Override the asset path when the consuming project stores assets elsewhere. */
  src?: string;
  style?: React.CSSProperties;
}

export declare function Lockup(props: LockupProps): JSX.Element;
