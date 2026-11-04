import React from 'react';
import { useMotion } from '../motion/Motion.jsx';
import { DISPLAY, ground, pad, useVw } from '../shared.jsx';

export function ProcessTrack({ steps = [], columns = 'auto', variant, ground: gName = 'dark', style }) {
  useMotion();
  const vw = useVw();
  const g = ground(gName);
  const v = variant || (gName === 'dark' ? 'marker' : 'ruled');
  const tpl = columns === 6 ? (vw >= 1200 ? 'repeat(6,minmax(0,1fr))' : vw >= 640 ? 'repeat(3,minmax(0,1fr))' : '1fr')
    : columns === 4 ? (vw >= 1100 ? 'repeat(4,minmax(0,1fr))' : vw >= 640 ? 'repeat(2,minmax(0,1fr))' : '1fr')
    : 'repeat(auto-fit,minmax(min(100%,200px),1fr))';
  const marker = v === 'marker';
  return (
    <ol data-anim="stagger" style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: tpl, gap: marker ? '48px 32px' : '48px clamp(24px,3vw,48px)', color: g.ink, fontFamily: 'var(--up-font-text)', ...style }}>
      {steps.map((s, i) => (
        <li key={i} style={marker ? { display: 'flex', flexDirection: 'column', gap: 18 } : { display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 24, borderTop: `1px solid ${g.open}` }}>
          {marker && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 44, height: 10, borderRadius: 999, background: g.accent, flex: 'none' }} />
              <div style={{ flex: 1, height: 1, background: g.rule }} />
            </div>
          )}
          <div style={{ fontFamily: 'var(--up-font-display)', fontWeight: 800, fontSize: marker ? 64 : 'clamp(48px,5vw,84px)', lineHeight: marker ? 0.9 : 0.8, color: g.accent }}>{s.n || pad(i + 1)}</div>
          <div style={{ ...DISPLAY, fontWeight: 800, fontSize: marker ? 26 : 'clamp(22px,1.9vw,28px)', lineHeight: marker ? 1 : 0.95 }}>{s.title}</div>
          {s.body && <p style={{ margin: 0, fontWeight: 300, fontSize: marker ? 17 : 'clamp(17px,1.3vw,19px)', lineHeight: marker ? 1.4 : 1.45, color: marker ? 'var(--up-grey-ink-dark)' : 'var(--up-grey-700)', textWrap: 'pretty' }}>{s.body}</p>}
        </li>
      ))}
    </ol>
  );
}
