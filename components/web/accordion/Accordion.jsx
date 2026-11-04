import React from 'react';
import { useMotion } from '../motion/Motion.jsx';
import { DISPLAY } from '../shared.jsx';

export function Accordion({ items = [], defaultOpen = 0, style }) {
  useMotion();
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div data-anim="stagger" style={{ borderTop: '1px solid #111', color: '#000', fontFamily: 'var(--up-font-text)', ...style }}>
      {items.map((f, i) => {
        const o = open === i;
        return (
          <div key={i} style={{ borderBottom: '1px solid var(--up-grey-300)' }}>
            <button type="button" aria-expanded={o} onClick={() => setOpen(o ? -1 : i)} style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 24, padding: '26px 0', ...DISPLAY, fontWeight: 800, fontSize: 'clamp(18px,1.6vw,22px)', lineHeight: 1.1 }}>
              <span>{f.q}</span>
              <span aria-hidden="true" style={{ position: 'relative', flex: 'none', width: 18, height: 18 }}>
                <span style={{ position: 'absolute', left: 0, top: 8, width: 18, height: 2, background: 'var(--up-sapphire)' }} />
                {!o && <span style={{ position: 'absolute', left: 8, top: 0, width: 2, height: 18, background: 'var(--up-sapphire)' }} />}
              </span>
            </button>
            {o && <p style={{ margin: 0, padding: '0 48px 28px 0', fontWeight: 300, fontSize: 17, lineHeight: 1.45, color: 'var(--up-grey-600)', textWrap: 'pretty' }}>{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
