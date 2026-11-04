import * as React from 'react';

/**
 * Uprated action button. Pill by default; square only when it sits inside a ruled grid.
 * Labels are sentence case in Gilroy Bold — never uppercase, never tracked out.
 * @startingPoint section="Core" subtitle="Pill buttons in every brand colourway" viewport="700x180"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** Colourway. Green is the default call to action; sapphire is the alternate. */
  variant?: 'primary' | 'sapphire' | 'solid' | 'outline' | 'ghostDark';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'pill' | 'square';
  disabled?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export declare function Button(props: ButtonProps): JSX.Element;
