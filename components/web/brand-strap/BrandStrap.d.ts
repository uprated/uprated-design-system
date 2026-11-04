/**
 * Black scrolling band from the live site: the brand line in ExtraBold then Light,
 * clamp(32,4.4vw,72), separated by green pills clamp(44,4vw,68) × clamp(12,1.1vw,18).
 * 30s loop. Used on Home between the purpose statement and the problem list.
 */
export interface BrandStrapProps {
  bold?: string;
  light?: string;
  /** Seconds per loop. Default 30. */
  duration?: number;
  style?: React.CSSProperties;
}

export declare function BrandStrap(props: BrandStrapProps): JSX.Element;
