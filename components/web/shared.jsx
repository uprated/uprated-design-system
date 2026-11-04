import React from 'react';

// Ground pairings as used on the live site. Grey is web-only.
export const GROUNDS = {
  dark:     { bg: '#000', ink: '#fff', muted: 'var(--up-grey-ink-dark)', rule: 'var(--up-rule-inverse)', open: 'var(--up-rule-inverse)', accent: 'var(--up-green)', label: 'var(--up-green)', meterOff: 'rgba(255,255,255,.18)' },
  light:    { bg: '#fff', ink: '#000', muted: 'var(--up-grey-600)', rule: '#DDD', open: '#111', accent: 'var(--up-sapphire)', label: 'var(--up-grey-500)', meterOff: '#DDD' },
  grey:     { bg: 'var(--up-grey-100)', ink: '#000', muted: 'var(--up-grey-700)', rule: '#CFCFCF', open: '#111', accent: 'var(--up-sapphire)', label: '#000', meterOff: '#CFCFCF' },
  green:    { bg: 'var(--up-green)', ink: '#000', muted: '#000', rule: 'rgba(0,0,0,.25)', open: '#000', accent: '#000', label: '#000', meterOff: 'rgba(0,0,0,.2)' },
  sapphire: { bg: 'var(--up-sapphire)', ink: '#fff', muted: '#fff', rule: 'rgba(255,255,255,.4)', open: '#fff', accent: '#fff', label: '#fff', meterOff: 'rgba(255,255,255,.3)' }
};

export function ground(name) {
  return GROUNDS[name] || GROUNDS.light;
}

export function pad(n) {
  return String(n).padStart(2, '0');
}

export const EYEBROW = { fontFamily: 'var(--up-font-text)', fontWeight: 700, fontSize: 13, letterSpacing: '0.2em', textTransform: 'uppercase' };
export const DISPLAY = { fontFamily: 'var(--up-font-display)', textTransform: 'uppercase', letterSpacing: 0 };
export const WRAP = { maxWidth: 2000, margin: '0 auto', paddingLeft: 'clamp(20px,5vw,96px)', paddingRight: 'clamp(20px,5vw,96px)', boxSizing: 'border-box' };
export const SECTION_PAD = 'clamp(80px,9vw,140px)';

// The live site switches layouts from innerWidth, not media queries.
export function useVw() {
  const [vw, setVw] = React.useState(typeof window !== 'undefined' ? window.innerWidth : 1440);
  React.useEffect(() => {
    const f = () => setVw(window.innerWidth);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  return vw;
}

export function cols(vw, big, bigAt, mid, midAt) {
  return vw >= bigAt ? `repeat(${big},minmax(0,1fr))` : vw >= midAt ? `repeat(${mid},minmax(0,1fr))` : '1fr';
}

// Plus / minus from two 2px bars. Vertical bar collapses when open.
export function plusMinus(open, color, size = 18) {
  const half = size / 2 - 1;
  return (
    <span aria-hidden="true" style={{ position: 'relative', flex: 'none', width: size, height: size }}>
      <span style={{ position: 'absolute', left: 0, top: half, width: size, height: 2, background: color }} />
      <span style={{ position: 'absolute', left: half, top: 0, width: 2, height: size, background: color, transform: `scaleY(${open ? 0 : 1})`, transition: 'transform 220ms ease' }} />
    </span>
  );
}

export function pill(w, h, bg, extra) {
  return <span aria-hidden="true" style={{ flex: 'none', display: 'inline-block', width: w, height: h, borderRadius: 999, background: bg, ...extra }} />;
}
