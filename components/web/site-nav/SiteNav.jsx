import React from 'react';
import { Button } from '../../core/Button.jsx';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW, useVw } from '../shared.jsx';

export const NAV_GROUPS = [
  ['Brand Strategy & Insight', ['Brand Strategy', 'Google Analytics Consultancy']],
  ['Performance Marketing', ['Paid Search', 'Paid Social', 'SEO & AEO', 'Email Marketing']],
  ['Social, Influencer & Content', ['Organic Social', 'Influencer Marketing']],
  ['Shopify & E-Commerce', ['Shopify & E-Commerce', 'Design & UX', 'CRO']]
].map(([title, links]) => ({ title, href: '#', links: links.map((label) => ({ label, href: '#' })) }));
const LINKS = [{ label: 'Work', href: '#' }, { label: 'Sectors', href: '#' }, { label: 'About', href: '#' }];
const T = '380ms ease';
const EASE = 'cubic-bezier(.2,.7,.2,1)';

export function SiteNav({
  current,
  groups = NAV_GROUPS,
  links = LINKS,
  cta = { label: "Let's chat", href: '#enquire' },
  logoLight = '../../assets/logo-white.png',
  logoDark = '../../assets/logo-black.png',
  homeHref = '#',
  sticky = true,
  defaultOpen = false,
  style
}) {
  useMotion();
  const vw = useVw();
  const desk = vw >= 1000;
  const [megaS, setMega] = React.useState(defaultOpen);
  const [menuS, setMenu] = React.useState(false);
  const [grp, setGrp] = React.useState(-1);
  const mega = desk && megaS;
  const menu = !desk && menuS;
  const openMega = () => { if (!megaS) setMega(true); };
  const closeMega = () => { if (megaS) setMega(false); };
  const logoH = 'clamp(48px,5vw,80px)';
  const bigLink = { minHeight: 56, display: 'flex', alignItems: 'center', fontFamily: 'var(--up-font-display)', fontWeight: 800, textTransform: 'uppercase', fontSize: 22, color: '#fff', textDecoration: 'none' };

  return (
    <header onMouseLeave={closeMega} style={{ position: sticky ? 'sticky' : 'relative', top: 0, zIndex: 50, background: mega ? '#fff' : '#000', color: mega ? '#000' : '#fff', transition: `background-color ${T}, color ${T}`, fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ maxWidth: 2000, margin: '0 auto', padding: '16px clamp(20px,5vw,96px)', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <a href={homeHref} style={{ position: 'relative', display: 'block', flex: 'none' }}>
          <img src={logoLight} alt="Uprated" style={{ height: logoH, width: 'auto', display: 'block', opacity: mega ? 0 : 1, transition: `opacity ${T}` }} />
          <img src={logoDark} alt="" aria-hidden="true" style={{ position: 'absolute', left: 0, top: 0, height: logoH, width: 'auto', display: 'block', opacity: mega ? 1 : 0, transition: `opacity ${T}` }} />
        </a>
        {desk ? (
          <>
            <nav style={{ display: 'flex', alignItems: 'center', gap: 'clamp(24px,3vw,48px)', ...EYEBROW }}>
              <button type="button" onMouseEnter={openMega} onClick={() => setMega((m) => !m)} aria-expanded={mega} style={{ all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', color: mega ? 'var(--up-sapphire)' : 'inherit', transition: `color ${T}` }}>
                <span>Services</span>
                <span style={{ width: 8, height: 8, borderRight: '2px solid currentColor', borderBottom: '2px solid currentColor', transform: `translateY(${mega ? '2px' : '-2px'}) rotate(${mega ? '225deg' : '45deg'})`, transition: 'transform 200ms ease' }} />
              </button>
              {links.map((l) => <a key={l.label} href={l.href || '#'} onMouseEnter={closeMega} style={{ padding: '12px 0', color: 'inherit', textDecoration: 'none' }}>{l.label}</a>)}
            </nav>
            {cta && <a href={cta.href} onMouseEnter={closeMega} style={{ flex: 'none', textDecoration: 'none' }}><Button variant="primary" size="sm">{cta.label}</Button></a>}
          </>
        ) : (
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} style={{ all: 'unset', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14, minHeight: 44, ...EYEBROW }}>
            <span>{menu ? 'Close' : 'Menu'}</span>
            <span style={{ position: 'relative', width: 26, height: 14 }}>
              <span style={{ position: 'absolute', left: 0, right: 0, top: menu ? 6 : 0, height: 2, background: 'var(--up-green)', transform: `rotate(${menu ? 45 : 0}deg)`, transition: 'all 220ms ease' }} />
              <span style={{ position: 'absolute', left: 0, right: 0, top: menu ? 6 : 12, height: 2, background: 'var(--up-green)', transform: `rotate(${menu ? -45 : 0}deg)`, transition: 'all 220ms ease' }} />
            </span>
          </button>
        )}
      </div>

      {desk && (
        <div aria-hidden={!mega} style={{ position: 'absolute', left: 0, right: 0, top: 'calc(100% - 1px)', paddingTop: 1, background: mega ? '#fff' : '#000', color: '#000', clipPath: `inset(0 0 ${mega ? '0%' : '100%'} 0)`, visibility: mega ? 'visible' : 'hidden', pointerEvents: mega ? 'auto' : 'none', transition: `background-color ${T}, clip-path 420ms ${EASE}, visibility 0s linear ${mega ? '0s' : '420ms'}` }}>
          <div style={{ opacity: mega ? 1 : 0, transform: `translateY(${mega ? 0 : -12}px)`, transition: `opacity 320ms ease, transform 420ms ${EASE}`, maxWidth: 2000, margin: '0 auto', padding: 'clamp(40px,4vw,64px) clamp(20px,5vw,96px) clamp(40px,4vw,56px)', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: 0 }}>
            {groups.map((g) => (
              <div key={g.title} style={{ display: 'flex', flexDirection: 'column', gap: 22, padding: '0 clamp(16px,2vw,32px)' }}>
                <a href={g.href || '#'} style={{ fontFamily: 'var(--up-font-display)', fontWeight: 800, textTransform: 'uppercase', fontSize: 'clamp(20px,1.7vw,26px)', lineHeight: 0.95, color: '#000', textWrap: 'balance', textDecoration: 'none' }}>{g.title}</a>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {g.links.map((l) => {
                    const c = l.label === current;
                    return (
                      <a key={l.label} href={l.href || '#'} aria-current={c ? 'page' : undefined} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '13px 0', fontWeight: c ? 700 : 300, fontSize: 16, color: c ? 'var(--up-sapphire)' : '#000', textDecoration: 'none' }}>
                        <span>{l.label}</span>
                        {c && <span style={{ flex: 'none', width: 22, height: 8, borderRadius: 999, background: 'var(--up-sapphire)' }} />}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {menu && (
        <div style={{ position: 'absolute', left: 0, right: 0, top: '100%', height: 'calc(100vh - 100%)', overflowY: 'auto', background: '#000' }}>
          <div style={{ padding: '8px clamp(20px,5vw,96px) 40px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '20px 0 8px', ...EYEBROW, color: 'var(--up-green)' }}>Services</div>
            {groups.map((g, i) => {
              const open = grp === i;
              return (
                <div key={g.title}>
                  <button type="button" onClick={() => setGrp(open ? -1 : i)} aria-expanded={open} style={{ all: 'unset', boxSizing: 'border-box', cursor: 'pointer', width: '100%', minHeight: 56, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '14px 0', fontFamily: 'var(--up-font-display)', fontWeight: 800, textTransform: 'uppercase', fontSize: 22, lineHeight: 1, color: '#fff' }}>
                    <span>{g.title}</span>
                    <span style={{ position: 'relative', flex: 'none', width: 16, height: 16 }}>
                      <span style={{ position: 'absolute', left: 0, top: 7, width: 16, height: 2, background: 'var(--up-green)' }} />
                      <span style={{ position: 'absolute', left: 7, top: 0, width: 2, height: 16, background: 'var(--up-green)', transform: `scaleY(${open ? 0 : 1})`, transition: 'transform 220ms ease' }} />
                    </span>
                  </button>
                  {open && (
                    <div style={{ display: 'flex', flexDirection: 'column', padding: '0 0 16px' }}>
                      {g.links.map((l) => {
                        const c = l.label === current;
                        return (
                          <a key={l.label} href={l.href || '#'} style={{ display: 'flex', alignItems: 'center', gap: 12, minHeight: 44, fontWeight: c ? 700 : 300, fontSize: 17, color: c ? 'var(--up-green)' : '#fff', textDecoration: 'none' }}>
                            <span>{l.label}</span>
                            {c && <span style={{ flex: 'none', width: 22, height: 8, borderRadius: 999, background: 'var(--up-green)' }} />}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <div style={{ display: 'flex', flexDirection: 'column', paddingTop: 16 }}>
              {links.map((l) => <a key={l.label} href={l.href || '#'} style={bigLink}>{l.label}</a>)}
            </div>
            {cta && <a href={cta.href} onClick={() => setMenu(false)} style={{ marginTop: 32, alignSelf: 'flex-start', textDecoration: 'none' }}><Button variant="primary" size="md">{cta.label}</Button></a>}
          </div>
        </div>
      )}
    </header>
  );
}
