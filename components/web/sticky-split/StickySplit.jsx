import React from 'react';
import { Headline } from '../headline/Headline.jsx';
import { NumberedRow } from '../numbered-row/NumberedRow.jsx';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW, ground } from '../shared.jsx';

export function StickySplit({ eyebrow, title, titleLight, intro, items, size = 'sm', top = 140, children, ground: gName = 'light', style }) {
  useMotion();
  const g = ground(gName);
  const lines = (Array.isArray(title) ? title : title ? [title] : []).map((t) => ({ text: t }));
  if (titleLight) lines.push({ text: titleLight, light: true });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: '56px clamp(40px,6vw,120px)', alignItems: 'start', color: g.ink, fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28, position: 'sticky', top }}>
        {eyebrow && <div data-anim="up" style={{ ...EYEBROW, color: g.label }}>{eyebrow}</div>}
        {lines.length > 0 && <Headline lines={lines} size={size === 'lg' ? 'clamp(40px,4.8vw,80px)' : 'split'} style={{ textWrap: 'balance' }} />}
        {intro && <p data-anim="up" style={{ margin: 0, maxWidth: 440, fontWeight: 300, fontSize: 'clamp(18px,1.5vw,21px)', lineHeight: 1.4, color: g.muted, textWrap: 'pretty' }}>{intro}</p>}
      </div>
      <div style={{ minWidth: 0 }}>
        {items && <NumberedRow items={items} size={size} ground={gName} />}
        {children}
      </div>
    </div>
  );
}
