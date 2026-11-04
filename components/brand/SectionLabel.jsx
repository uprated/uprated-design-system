import React from 'react';

export function SectionLabel({ children, ground = 'light', color, size = 24, style }) {
  return (
    <div
      style={{
        fontFamily: 'var(--up-font-text)',
        fontWeight: 'var(--up-weight-label)',
        fontSize: size,
        letterSpacing: 'var(--up-track-label)',
        textTransform: 'uppercase',
        color: color || (ground === 'dark' ? 'var(--up-text-label)' : 'var(--up-text-label)'),
        ...style
      }}
    >
      {children}
    </div>
  );
}
