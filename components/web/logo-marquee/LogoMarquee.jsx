import React from 'react';

const MASK = 'linear-gradient(90deg,transparent,#000 4%,#000 96%,transparent)';
// Stand-in wordmarks used on the live site until real logo files are supplied.
const MARKS = [
  { w: 31, h: 31, r: '999px', bg: '#000', ring: 'none', rot: 0 },
  { w: 28, h: 28, r: '0px', bg: '#000', ring: 'none', rot: 45 },
  { w: 31, h: 31, r: '999px', bg: 'transparent', ring: 'inset 0 0 0 5px #000', rot: 0 },
  { w: 39, h: 17, r: '999px', bg: '#000', ring: 'none', rot: 0 },
  { w: 31, h: 15, r: '22px 22px 0 0', bg: '#000', ring: 'none', rot: 0 },
  { w: 0, h: 0, r: '0px', bg: 'transparent', ring: 'none', rot: 0 }
];
const TYPE = [
  { font: 'var(--up-font-display)', w: 800, tt: 'uppercase', ls: '0', fs: 27 },
  { font: 'Georgia, serif', w: 400, tt: 'none', ls: '0', fs: 31 },
  { font: 'var(--up-font-text)', w: 300, tt: 'uppercase', ls: '0.22em', fs: 20 },
  { font: 'var(--up-font-display)', w: 800, tt: 'lowercase', ls: '0', fs: 31 },
  { font: 'Georgia, serif', w: 700, tt: 'uppercase', ls: '0.08em', fs: 22 },
  { font: 'var(--up-font-text)', w: 700, tt: 'none', ls: '0', fs: 28 }
];
export const CLIENTS = ['Osprey Packs', 'Hydro Flask', "Barry's", 'Revlon', 'Sam Edelman', 'Curlsmith', 'OXO', 'Homepride', 'Brakeburn', 'ASC', 'Bents', 'Crowdfunder'];

export function LogoMarquee({ logos = CLIENTS, duration = 40, style }) {
  const list = logos.map((l) => (typeof l === 'string' ? { name: l } : l));
  const gap = 'clamp(48px,5vw,88px)';
  const group = (k) => (
    <div key={k} aria-hidden={k > 0 || undefined} style={{ flex: 'none', display: 'flex', alignItems: 'center', gap, paddingRight: gap }}>
      {list.map((c, i) => {
        if (c.src) return <img key={i} src={c.src} alt={k ? '' : c.name || ''} style={{ height: 48, width: 'auto', display: 'block' }} />;
        const m = MARKS[(i * 5) % 6], t = TYPE[i % 6];
        return (
          <div key={i} role="img" aria-label={c.name} style={{ flex: 'none', height: 128, display: 'flex', alignItems: 'center', gap: 14, color: '#000' }}>
            <span aria-hidden="true" style={{ flex: 'none', width: m.w, height: m.h, borderRadius: m.r, background: m.bg, boxShadow: m.ring, transform: `rotate(${m.rot}deg)` }} />
            <span aria-hidden="true" style={{ fontFamily: t.font, fontWeight: t.w, textTransform: t.tt, letterSpacing: t.ls, fontSize: t.fs, lineHeight: 1, whiteSpace: 'nowrap' }}>{c.name}</span>
          </div>
        );
      })}
    </div>
  );
  return (
    <div style={{ background: '#fff', padding: 'clamp(24px,3vw,48px) 0', ...style }}>
      <div className="upw-marquee" style={{ overflow: 'hidden', WebkitMaskImage: MASK, maskImage: MASK }}>
        <div className="upw-loop" style={{ display: 'flex', width: 'max-content', animationDuration: `${duration}s` }}>{group(0)}{group(1)}</div>
      </div>
    </div>
  );
}
