import React from 'react';

const FLOW_A = 'M299.904 29.3672C441.688 55.9141 847.88 340.69 698.432 466.184C548.984 591.679 200.725 482.012 238.592 340.69C285.247 166.572 794.231 538.585 667.775 700.28C541.319 861.974 -39.8215 531 36.8185 422.399C113.458 313.798 476.174 743.72 357.383 898.175';
const FLOW_B = 'M229.038 28.6406C314.08 53.9234 557.714 325.138 468.075 444.657C378.436 564.175 155.488 405.584 192.263 325.138C229.038 244.693 525.535 513.61 449.687 667.605C373.839 821.6 -12.298 674.5 33.6707 571.071C79.6393 467.641 334.765 708.977 263.514 856.076';

export function FlowMark({
  path = 'a',
  color = 'var(--up-green)',
  width = 640,
  height = 420,
  scale = 1.8,
  x = -430,
  y = -200,
  opacity = 1,
  clip = false,
  strokeWidth = 60,
  style
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ display: 'block', overflow: clip ? 'hidden' : 'visible', opacity, pointerEvents: 'none', ...style }}
    >
      <path
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        transform={`translate(${x},${y}) scale(${scale})`}
        d={path === 'b' ? FLOW_B : FLOW_A}
      />
    </svg>
  );
}
