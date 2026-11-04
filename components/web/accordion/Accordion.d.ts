/**
 * FAQ accordion from the live site: #111 opening rule, grey-300 row rules, uppercase
 * ExtraBold questions clamp(18,1.6vw,22) with 26px padding, an 18px sapphire plus that
 * becomes a minus, 17px Light grey answers. One open at a time; answers appear instantly.
 * White ground only.
 */
export interface AccordionProps {
  items: Array<{ q: string; a: string }>;
  /** Index open on load; -1 for none. Default 0. */
  defaultOpen?: number;
  style?: React.CSSProperties;
}

export declare function Accordion(props: AccordionProps): JSX.Element;
