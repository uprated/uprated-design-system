import React from 'react';
import { Headline } from '../headline/Headline.jsx';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW, DISPLAY, pad } from '../shared.jsx';

// The expandable services index on sapphire (Shopify page).
export function ServiceIndex({ eyebrow = 'The full stack', title = 'Everything your store needs.', titleLight = 'One team.', intro = 'Take one service or the full stack. Open any to see what it covers.', items = [], defaultOpen = 0, cta = 'Explore this service', style }) {
  useMotion();
  const [on, setOn] = React.useState(defaultOpen);
  const numW = 'clamp(28px,4vw,64px)';
  return (
    <section style={{ position: 'relative', background: 'var(--up-sapphire)', color: '#fff', overflow: 'hidden', fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ position: 'relative', maxWidth: 2000, margin: '0 auto', padding: 'clamp(80px,9vw,140px) clamp(20px,5vw,96px)', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32, marginBottom: 'clamp(48px,6vw,96px)' }}>
          <div>
            <div data-anim="up" style={{ ...EYEBROW, marginBottom: 24 }}>{eyebrow}</div>
            <Headline lines={[title, { text: titleLight, light: true }]} />
          </div>
          {intro && <p data-anim="up" style={{ margin: 0, maxWidth: 380, fontWeight: 300, fontSize: 19, lineHeight: 1.4 }}>{intro}</p>}
        </div>
        <div data-anim="stagger" style={{ borderTop: '1px solid #fff' }}>
          {items.map((s, i) => {
            const open = on === i;
            return (
              <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,.4)' }}>
                <button type="button" aria-expanded={open} onClick={() => setOn(open ? -1 : i)} style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: '100%', display: 'grid', gridTemplateColumns: 'auto minmax(0,1fr) auto', alignItems: 'center', gap: 'clamp(14px,2.4vw,40px)', padding: 'clamp(18px,2vw,28px) 0' }}>
                  <span style={{ fontFamily: 'var(--up-font-display)', fontWeight: 800, fontSize: numW, lineHeight: 0.9, color: open ? 'var(--up-green)' : '#fff', minWidth: '1.4em', transition: 'color 200ms ease' }}>{s.n || pad(i + 1)}</span>
                  <span style={{ ...DISPLAY, fontWeight: 800, fontSize: 'clamp(20px,3.4vw,52px)', lineHeight: 0.95, textWrap: 'balance' }}>{s.title}</span>
                  <span aria-hidden="true" style={{ position: 'relative', flex: 'none', width: 'clamp(40px,4vw,56px)', height: 'clamp(40px,4vw,56px)', borderRadius: 999, background: open ? 'var(--up-green)' : 'rgba(255,255,255,.16)', transition: 'background 220ms ease' }}>
                    <span style={{ position: 'absolute', left: '50%', top: '50%', width: '40%', height: 2, marginLeft: '-20%', marginTop: -1, background: open ? '#000' : '#fff' }} />
                    <span style={{ position: 'absolute', left: '50%', top: '50%', width: 2, height: '40%', marginLeft: -1, marginTop: '-20%', background: open ? '#000' : '#fff', transform: `scaleY(${open ? 0 : 1})`, transition: 'transform 260ms ease' }} />
                  </span>
                </button>
                <div style={{ display: 'grid', gridTemplateRows: open ? '1fr' : '0fr', transition: 'grid-template-rows 520ms cubic-bezier(.2,.7,.2,1)' }}>
                  <div style={{ overflow: 'hidden', minHeight: 0 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))', gap: '28px clamp(32px,5vw,96px)', padding: '4px 0 clamp(32px,3.4vw,56px)', opacity: open ? 1 : 0, transition: 'opacity 400ms ease 120ms' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, paddingLeft: `calc(${numW} * 1.4 + clamp(14px,2.4vw,40px))` }}>
                        <p style={{ margin: 0, maxWidth: 520, fontWeight: 300, fontSize: 'clamp(17px,1.5vw,21px)', lineHeight: 1.4, textWrap: 'pretty' }}>{s.body}</p>
                        {s.href && <div><a href={s.href} className="upw-pill-link" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 50, padding: '0 26px', borderRadius: 999, background: 'var(--up-green)', color: '#000', fontWeight: 700, fontSize: 16, textDecoration: 'none', '--upw-focus': '#fff' }}>{cta}</a></div>}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
                        {s.outcome && <div style={{ ...DISPLAY, fontSize: 'clamp(28px,3vw,48px)', lineHeight: 0.92, textWrap: 'balance' }}><span style={{ fontWeight: 800, color: 'var(--up-green)' }}>{s.outcome[0]}</span> <span style={{ fontWeight: 300 }}>{s.outcome[1]}</span></div>}
                        {s.includes && (
                          <div style={{ borderTop: '1px solid #fff' }}>
                            <div style={{ padding: '14px 0 6px', fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase' }}>What's included</div>
                            {s.includes.map((t, k) => (
                              <div key={k} style={{ display: 'grid', gridTemplateColumns: '40px minmax(0,1fr)', alignItems: 'baseline', gap: 12, padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,.4)' }}>
                                <span style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.14em', color: 'var(--up-green)' }}>{pad(k + 1)}</span>
                                <span style={{ fontWeight: 300, fontSize: 17, lineHeight: 1.35 }}>{t}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
