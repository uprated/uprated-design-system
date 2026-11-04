import React from 'react';

export function StatFigure({ value, label, children, ground = 'dark', accent, size = 96, weight = 800, style }) {
  const dark = ground === 'dark';
  return (
    <div style={{ fontFamily: 'var(--up-font-text)', ...style }}>
      <div
        style={{
          fontFamily: 'var(--up-font-display)',
          fontSize: size,
          lineHeight: 1,
          fontWeight: weight,
          letterSpacing: 0,
          color: accent || (dark ? 'var(--up-green)' : 'var(--up-text)')
        }}
      >
        {value}
      </div>
      {label ? (
        <div
          style={{
            marginTop: 18,
            fontSize: Math.max(13, Math.round(size * 0.19)),
            fontWeight: 300,
            letterSpacing: 'var(--up-track-label-tight)',
            textTransform: 'uppercase',
            color: dark ? 'var(--up-text-inverse)' : 'var(--up-text-label)'
          }}
        >
          {label}
        </div>
      ) : null}
      {children ? (
        <p
          style={{
            margin: '14px 0 0',
            fontWeight: 300,
            fontSize: Math.max(13, Math.round(size * 0.19)),
            lineHeight: 1.35,
            color: dark ? 'var(--up-text-muted-inverse)' : 'var(--up-text-muted)'
          }}
        >
          {children}
        </p>
      ) : null}
    </div>
  );
}
