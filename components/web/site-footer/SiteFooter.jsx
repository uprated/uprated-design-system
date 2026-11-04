import React from 'react';
import { useMotion } from '../motion/Motion.jsx';

const HOME_COLUMNS = [
  { title: 'Bournemouth', items: [{ label: '4 Upper Hinton Rd\nBournemouth, BH1 2HH' }, { label: '+44 (0) 1202 559 887', href: 'tel:+441202559887' }] },
  { title: 'New York', items: [{ label: '270 Lafayette Street, Suite 600\nNew York, NY 10012' }] },
  { title: 'Uprated', items: ['Work', 'Sectors', 'About', 'Contact'].map((label) => ({ label, href: '#' })).concat([{ label: 'LinkedIn', href: 'https://linkedin.com/company/uprated/' }, { label: 'Instagram', href: 'https://instagram.com/upratedagency/' }]) }
];

export function SiteFooter({
  logo = '../../assets/logo-white.png',
  tagline = 'Stronger brands. Smarter growth. Less friction.',
  columns = HOME_COLUMNS,
  layout = 'grid',
  legal = 'Uprated Ltd, registered in England & Wales, 08919869.',
  legalLinks = [{ label: 'Privacy', href: '#' }, { label: 'Cookies', href: '#' }],
  style
}) {
  useMotion();
  const head = { fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--up-green)' };
  const col = (c) => (
    <div key={c.title} style={{ display: 'flex', flexDirection: 'column', gap: layout === 'grid' ? 10 : 12, fontWeight: 300, fontSize: 15, lineHeight: 1.4 }}>
      <div style={{ ...head, marginBottom: layout === 'grid' ? 6 : 4 }}>{c.title}</div>
      {c.items.map((it, i) => it.href
        ? <a key={i} href={it.href} style={{ color: 'inherit', textDecoration: 'none' }}>{it.label}</a>
        : <span key={i} style={{ whiteSpace: 'pre-line' }}>{it.label}</span>)}
    </div>
  );
  const brand = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <img src={logo} alt="Uprated" style={{ height: 56, width: 'auto', display: 'block', alignSelf: 'flex-start' }} />
      <p data-anim={layout === 'split' ? 'up' : undefined} style={{ margin: 0, maxWidth: layout === 'grid' ? 280 : 320, fontWeight: 300, fontSize: 15, lineHeight: 1.4, color: 'var(--up-grey-ink-dark)' }}>{tagline}</p>
    </div>
  );
  return (
    <footer style={{ background: '#000', color: '#fff', fontFamily: 'var(--up-font-text)', ...style }}>
      {layout === 'grid' ? (
        <div style={{ maxWidth: 2000, margin: '0 auto', padding: 'clamp(56px,6vw,88px) clamp(20px,5vw,96px) 40px', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 48 }}>
          {brand}{columns.map(col)}
        </div>
      ) : (
        <div style={{ maxWidth: 2000, margin: '0 auto', padding: '64px clamp(20px,5vw,96px) 40px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 40 }}>
          {brand}
          <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>{columns.map(col)}</div>
        </div>
      )}
      <div style={{ maxWidth: 2000, margin: '0 auto', padding: '24px clamp(20px,5vw,96px) 40px', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, borderTop: '1px solid var(--up-rule-inverse)', fontWeight: 300, fontSize: 13, color: 'var(--up-grey-500)' }}>
        <span>{legal}</span>
        {legalLinks && legalLinks.length > 0 && <span style={{ display: 'flex', gap: 24 }}>{legalLinks.map((l) => <a key={l.label} href={l.href} style={{ color: 'inherit', textDecoration: 'none' }}>{l.label}</a>)}</span>}
      </div>
    </footer>
  );
}
