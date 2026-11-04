/**
 * Link-styled pill from the live site. Primary: solid pill, md 50px / 26px / Bold 16,
 * lg 56px / 30px / Bold 17. Secondary: inset 1px outline in the ground's ink. Text:
 * Bold 16 label plus a 28×8 pill arrow. Hover lifts 1px (120ms); focus is a 3px
 * outline offset 4px (white on dark grounds). Use Button for in-form actions.
 */
export interface PillLinkProps {
  children?: React.ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'text';
  /** Pill fill (primary) or arrow colour (text). Default green. */
  tone?: 'green' | 'sapphire' | 'black' | 'white';
  ground?: 'dark' | 'light' | 'grey' | 'green' | 'sapphire';
  size?: 'md' | 'lg';
  onClick?: (e: React.MouseEvent) => void;
  style?: React.CSSProperties;
}

export declare function PillLink(props: PillLinkProps): JSX.Element;
