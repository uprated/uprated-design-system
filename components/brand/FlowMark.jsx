import React from 'react';

const FLOW_A = 'M299.904 29.3672C441.688 55.9141 847.88 340.69 698.432 466.184C548.984 591.679 200.725 482.012 238.592 340.69C285.247 166.572 794.231 538.585 667.775 700.28C541.319 861.974 -39.8215 531 36.8185 422.399C113.458 313.798 476.174 743.72 357.383 898.175';
const FLOW_B = 'M229.038 28.6406C314.08 53.9234 557.714 325.138 468.075 444.657C378.436 564.175 155.488 405.584 192.263 325.138C229.038 244.693 525.535 513.61 449.687 667.605C373.839 821.6 -12.298 674.5 33.6707 571.071C79.6393 467.641 334.765 708.977 263.514 856.076';

const VB = '0 -6 886 942';
const RATIO = 886 / 942;

/**
 * Two modes.
 * Fill (live website): pass width/height (usually "100%") and place it inside a
 *   positioned wrapper: top:-15%; height:130%; aspect-ratio:886/942; translateX(15–52%).
 * Self-placed (decks, quick use): omit width/height; it sizes itself to 130% of the
 *   positioned parent and bleeds off `side` by `bleed`.
 */
export function FlowMark({
  path = 'a',
  color = 'var(--up-green)',
  width,
  height,
  side = 'right',
  bleed = 0.3,
  overrun = 0.15,
  opacity = 1,
  strokeWidth = 60,
  style
}) {
  const d = path === 'b' ? FLOW_B : FLOW_A; // 'c' is the purple master of path a
  const line = <path fill="none" stroke={color} strokeWidth={strokeWidth} d={d} />;
  if (width != null || height != null) {
    return (
      <svg viewBox={VB} width={width ?? '100%'} height={height ?? '100%'} preserveAspectRatio="xMidYMid meet" style={{ display: 'block', overflow: 'visible', opacity, pointerEvents: 'none', ...style }}>
        {line}
      </svg>
    );
  }
  const o = Math.max(0.1, overrun);
  const h = (1 + o * 2) * 100;
  return (
    <svg
      viewBox={VB}
      preserveAspectRatio="xMidYMid meet"
      style={{
        position: 'absolute', top: `${-o * 100}%`, height: `${h}%`, aspectRatio: String(RATIO), width: 'auto',
        [side]: 0, transform: `translateX(${side === 'left' ? -bleed * 100 : bleed * 100}%)`,
        display: 'block', overflow: 'visible', opacity, pointerEvents: 'none', ...style
      }}
    >
      {line}
    </svg>
  );
}
