import * as React from 'react';

/**
 * A ruled content block — hairline above, no box, no shadow, no radius.
 * The brand has no card-with-border-and-shadow pattern; content is separated by rules.
 * @startingPoint section="Core" subtitle="Ruled content blocks, light and dark" viewport="700x260"
 */
export interface CardProps {
  eyebrow?: string;
  title?: string;
  children?: React.ReactNode;
  /** Override the title colour — sapphire is used for column titles on white. */
  accent?: string;
  ground?: 'light' | 'dark';
  style?: React.CSSProperties;
}

export declare function Card(props: CardProps): JSX.Element;
