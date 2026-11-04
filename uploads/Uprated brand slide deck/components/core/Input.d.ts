import * as React from 'react';

/** Underlined text field — rules only, no boxes. */
export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ground?: 'light' | 'dark';
  type?: string;
  style?: React.CSSProperties;
}

export declare function Input(props: InputProps): JSX.Element;
