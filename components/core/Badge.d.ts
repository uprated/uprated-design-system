import * as React from 'react';

/** Small uppercase pill for status, sector or section tagging. */
export interface BadgeProps {
  children?: React.ReactNode;
  tone?: 'green' | 'sapphire' | 'black' | 'white' | 'outline';
  style?: React.CSSProperties;
}

export declare function Badge(props: BadgeProps): JSX.Element;
