import React from 'react';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW, DISPLAY, ground, pad } from '../shared.jsx';

// Live-site numbered lists: "where brands get stuck" (lg), risks / report contents (sm),
// and the six leaks (meter + detail columns).
export function NumberedRow({ items = [], size = 'sm', ground: gName = 'light', start = 1, style }) {
  useMotion();
  const g = ground(gName);
  const lg = size === 'lg';
  return (
    <ol data-anim="stagger" style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: `1px solid ${g.open}`, color: g.ink, fontFamily: 'var(--up-font-text)', ...style }}>
      {items.map((it, i) => (
        <li key={i} style={{ display: 'grid', gridTemplateColumns: lg ? 'auto minmax(0,1fr)' : 'clamp(48px,5vw,72px) minmax(0,1fr)', gap: lg ? 'clamp(16px,2.4vw,40px)' : '10px 20px', padding: lg ? 'clamp(28px,3vw,44px) 0' : 'clamp(26px,2.8vw,40px) 0', borderBottom: `1px solid ${g.rule}` }}>
          <span aria-hidden="true" style={{ fontFamily: 'var(--up-font-display)', fontWeight: 800, fontSize: lg ? 'clamp(36px,4vw,64px)' : 'clamp(24px,2.2vw,32px)', lineHeight: lg ? 0.85 : 1, color: g.accent, minWidth: lg ? '1.3em' : undefined }}>{it.n || pad(start + i)}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: lg ? 16 : 12 }}>
            {it.label && <div style={{ ...EYEBROW, color: g.label }}>{it.label}</div>}
            <h3 style={{ margin: 0, ...DISPLAY, fontWeight: 800, fontSize: lg ? 'clamp(26px,2.8vw,44px)' : 'clamp(22px,2.2vw,32px)', lineHeight: 0.95, textWrap: 'balance' }}>{it.title}</h3>
            {it.from && (
              <p style={{ margin: 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px 14px', fontSize: 'clamp(18px,1.6vw,22px)', lineHeight: 1.25 }}>
                <span style={{ fontWeight: 300, color: g.muted }}>{it.from}</span>
                <span aria-hidden="true" style={{ flex: 'none', width: 28, height: 8, borderRadius: 999, background: g.accent }} />
                <span style={{ fontWeight: 700 }}>{it.to}</span>
              </p>
            )}
            {it.meter != null && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span aria-hidden="true" style={{ display: 'flex', gap: 4 }}>
                  {[0, 1, 2].map((k) => <span key={k} style={{ width: 18, height: 6, borderRadius: 999, background: k < it.meter ? g.accent : g.meterOff }} />)}
                </span>
                <span style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase' }}>Confidence: {it.conf || ['Low', 'Low', 'Medium', 'High'][it.meter]}</span>
              </div>
            )}
            {it.body && <p style={{ margin: 0, maxWidth: 560, fontWeight: 300, fontSize: lg ? 17 : 'clamp(17px,1.3vw,19px)', lineHeight: 1.45, color: g.muted, textWrap: 'pretty' }}>{it.body}</p>}
            {it.fix && <span style={{ fontWeight: 300, fontSize: 'clamp(17px,1.3vw,19px)', lineHeight: 1.45, color: g.muted, textWrap: 'pretty' }}><span style={{ fontWeight: 700, color: g.ink }}>What we do: </span>{it.fix}</span>}
            {it.details && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,240px),1fr))', gap: '16px clamp(24px,3vw,48px)', paddingTop: 4 }}>
                {it.details.map((d) => (
                  <div key={d.label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--up-grey-500)' }}>{d.label}</span>
                    <span style={{ fontWeight: 300, fontSize: 'clamp(17px,1.3vw,19px)', lineHeight: 1.45, textWrap: 'pretty' }}>{d.text}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
