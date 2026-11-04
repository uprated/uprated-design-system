import React from 'react';
import { Headline } from '../headline/Headline.jsx';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW } from '../shared.jsx';

// Two-column "Horizon or headless?" comparison (Shopify Headless page).
export function Comparison({ eyebrow, title, titleLight, intro, columns = [], style }) {
  useMotion();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(48px,6vw,96px)', color: '#000', fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: '32px clamp(40px,6vw,120px)', alignItems: 'end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {eyebrow && <div data-anim="up" style={{ ...EYEBROW, color: 'var(--up-grey-500)' }}>{eyebrow}</div>}
          <Headline lines={[title, { text: titleLight, light: true }]} size="split" />
        </div>
        {intro && <p data-anim="up" style={{ margin: 0, maxWidth: 520, fontWeight: 300, fontSize: 'clamp(18px,1.5vw,21px)', lineHeight: 1.4, color: 'var(--up-grey-600)', textWrap: 'pretty' }}>{intro}</p>}
      </div>
      <div data-anim="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: '56px clamp(40px,5vw,96px)' }}>
        {columns.map((c, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 28, borderTop: '1px solid #111' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span aria-hidden="true" style={{ width: 44, height: 10, borderRadius: 999, background: c.marker || (i ? '#000' : 'var(--up-sapphire)') }} />
              <span style={{ ...EYEBROW, color: 'var(--up-sapphire)' }}>{c.label}</span>
            </div>
            <h3 style={{ margin: 0, fontFamily: 'var(--up-font-display)', textTransform: 'uppercase', letterSpacing: 0, lineHeight: 0.89, fontWeight: 800, fontSize: 'clamp(34px,3.6vw,60px)' }}>{c.title}</h3>
            <dl style={{ margin: 0, display: 'flex', flexDirection: 'column' }}>
              {c.rows.map((r) => (
                <div key={r.k} style={{ display: 'grid', gridTemplateColumns: 'minmax(110px,0.4fr) minmax(0,1fr)', gap: '8px 20px', padding: '18px 0', borderBottom: '1px solid #DDD' }}>
                  <dt style={{ fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: 12, paddingTop: 3 }}>{r.k}</dt>
                  <dd style={{ margin: 0, fontWeight: 300, fontSize: 'clamp(17px,1.3vw,19px)', lineHeight: 1.45, color: 'var(--up-grey-700)', textWrap: 'pretty' }}>{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
