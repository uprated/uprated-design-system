/**
 * Installs the web motion runtime and sets the page's motion level. Renders nothing.
 * Every web component installs the runtime on its own; mount <Motion> once per page
 * only to choose a level. The runtime reveals [data-anim="up|lines|stagger|wipe"]
 * once on scroll into view, counts up [data-count], and drives [data-tilt].
 * prefers-reduced-motion always wins.
 */
export interface MotionProps {
  /** strong (default on web) · subtle (about 45% travel) · off */
  level?: 'strong' | 'subtle' | 'off';
}

export declare function Motion(props: MotionProps): null;
