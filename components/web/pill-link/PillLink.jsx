import React from 'react';
import { ground } from '../shared.jsx';

const FILL = { green: ['var(--up-green)', '#000'], sapphire: ['var(--up-sapphire)', '#fff'], black: ['#000', '#fff'], white: ['#fff', '#000'] };

export function PillLink({ children, href = '#', variant = 'primary', tone = 'green', ground: gName = 'dark', size = 'md', onClick, style }) {
  const g = ground(gName);
  const lg = size === 'lg';
  const focus = { '--upw-focus': gName === 'dark' || gName === 'sapphire' ? '#fff' : '#000' };
  if (variant === 'text') {
    const arrow = tone === 'green' && gName !== 'dark' ? g.accent : (FILL[tone] || FILL.green)[0];
    return (
      <a href={href} onClick={onClick} className="upw-pill-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 44, fontFamily: 'var(--up-font-text)', fontWeight: 700, fontSize: 16, color: g.ink, textDecoration: 'none', ...focus, ...style }}>
        <span>{children}</span>
        <span aria-hidden="true" className="upw-arrow" style={{ width: 28, height: 8, borderRadius: 999, background: arrow }} />
      </a>
    );
  }
  const [bg, ink] = FILL[tone] || FILL.green;
  const look = variant === 'secondary' ? { background: 'transparent', color: g.ink, boxShadow: `inset 0 0 0 1px ${g.ink}` } : { background: bg, color: ink };
  return (
    <a href={href} onClick={onClick} className="upw-pill-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 14, minHeight: lg ? 56 : 50, padding: lg ? '0 30px' : '0 26px', borderRadius: 999, fontFamily: 'var(--up-font-text)', fontWeight: 700, fontSize: lg ? 17 : 16, textDecoration: 'none', whiteSpace: 'nowrap', ...look, ...focus, ...style }}>
      {children}
    </a>
  );
}
