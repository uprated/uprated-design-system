/**
 * Caps-label breadcrumb: 13px Bold, 0.2em, 18×6 accent pill separators, current item
 * in the accent. Parent links turn green on hover.
 */
export interface BreadcrumbProps {
  items: Array<{ label: string; href?: string }>;
  ground?: 'dark' | 'light';
  style?: React.CSSProperties;
}

export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
