import React from 'react';

export function Card({ eyebrow, title, children, accent, ground = 'light', style }) {
  const dark = ground === 'dark';
  return (
    <div
      style={{
        fontFamily: 'var(--up-font-text)',
        borderTop: `1px solid ${dark ? 'var(--up-rule-inverse)' : 'var(--up-rule-strong)'}`,
        paddingTop: 24,
        background: 'transparent',
        borderRadius: 'var(--up-radius-none)',
        ...style
      }}
    >
      {eyebrow ? (
        <div
          style={{
            fontSize: 14,
            fontWeight: 'var(--up-weight-label)',
            letterSpacing: 'var(--up-track-label)',
            textTransform: 'uppercase',
            color: dark ? 'var(--up-text-muted-inverse)' : 'var(--up-text-muted)'
          }}
        >
          {eyebrow}
        </div>
      ) : null}
      {title ? (
        <h3
          style={{
            margin: eyebrow ? '12px 0 0' : 0,
            fontFamily: 'var(--up-font-display)',
            fontWeight: 800,
            fontSize: 26,
            lineHeight: 1.02,
            letterSpacing: 0,
            textTransform: 'uppercase',
            color: accent || (dark ? 'var(--up-text-inverse)' : 'var(--up-text)')
          }}
        >
          {title}
        </h3>
      ) : null}
      {children ? (
        <p
          style={{
            margin: '14px 0 0',
            fontWeight: 300,
            fontSize: 17,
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
