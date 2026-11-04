import React from 'react';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW } from '../shared.jsx';

export function PillStrip({ label = 'We move brands from', items = [], ground = 'dark', style }) {
  useMotion();
  const dark = ground === 'dark';
  return (
    <section style={{ background: dark ? '#000' : '#fff', color: dark ? '#fff' : '#000', borderTop: `1px solid ${dark ? 'var(--up-rule-inverse)' : 'var(--up-grey-200)'}`, fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ maxWidth: 2000, margin: '0 auto', padding: 'clamp(28px,3vw,44px) clamp(20px,5vw,96px)', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px clamp(24px,3vw,48px)' }}>
        <span style={{ ...EYEBROW, color: dark ? 'var(--up-grey-ink-dark)' : 'var(--up-grey-500)' }}>{label}</span>
        <div data-anim="stagger" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {items.map((p) => <span key={p} style={{ display: 'inline-flex', alignItems: 'center', minHeight: 40, padding: '0 18px', borderRadius: 999, boxShadow: `inset 0 0 0 1px ${dark ? 'var(--up-rule-inverse)' : 'var(--up-grey-300)'}`, fontWeight: 700, fontSize: 15 }}>{p}</span>)}
        </div>
      </div>
    </section>
  );
}
