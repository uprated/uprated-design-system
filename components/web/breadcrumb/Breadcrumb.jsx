import React from 'react';
import { EYEBROW, ground } from '../shared.jsx';

export function Breadcrumb({ items = [], ground: gName = 'dark', style }) {
  const g = ground(gName);
  return (
    <nav aria-label="Breadcrumb" data-anim="up" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, ...EYEBROW, ...style }}>
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {i > 0 && <span aria-hidden="true" style={{ width: 18, height: 6, borderRadius: 999, background: g.accent }} />}
            {last
              ? <span aria-current="page" style={{ color: g.accent }}>{it.label}</span>
              : <a href={it.href || '#'} className="upw-crumb" style={{ color: g.ink, textDecoration: 'none' }}>{it.label}</a>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
