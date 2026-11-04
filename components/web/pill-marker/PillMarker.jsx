import React from 'react';

export function PillMarker({ color = 'currentColor', width = 'var(--up-pill-marker-w)', height = 'var(--up-pill-marker-h)', className, style }) {
  return (
    <span
      aria-hidden="true"
      className={className}
      style={{ display: 'inline-block', flex: 'none', width, height, borderRadius: 'var(--up-radius-pill)', background: color, ...style }}
    />
  );
}
