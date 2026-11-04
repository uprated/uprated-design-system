import React from 'react';

const TONES = {
  green:    { background: 'var(--up-green)',    color: 'var(--up-black)' },
  sapphire: { background: 'var(--up-sapphire)', color: 'var(--up-white)' },
  black:    { background: 'var(--up-black)',    color: 'var(--up-white)' },
  white:    { background: 'var(--up-white)',    color: 'var(--up-black)' },
  outline:  { background: 'transparent',        color: 'var(--up-black)', boxShadow: 'inset 0 0 0 1px var(--up-black)' }
};

export function Badge({ children, tone = 'green', style }) {
  const t = TONES[tone] || TONES.green;
  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily: 'var(--up-font-text)',
        fontWeight: 800,
        fontSize: 15,
        lineHeight: 1,
        letterSpacing: 'var(--up-track-label-tight)',
        textTransform: 'uppercase',
        padding: '9px 16px',
        borderRadius: 'var(--up-radius-pill)',
        ...t,
        ...style
      }}
    >
      {children}
    </span>
  );
}
