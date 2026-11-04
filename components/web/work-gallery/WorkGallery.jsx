import React from 'react';
import { Headline } from '../headline/Headline.jsx';
import { useMotion, motionOff } from '../motion/Motion.jsx';
import { EYEBROW, DISPLAY, pad, useVw } from '../shared.jsx';

// Pinned horizontal case-study gallery, ported from the live Home page.
export function WorkGallery({ id = 'work', eyebrow = 'Selected work', title = "Brands we've", titleLight = 'helped grow.', items = [], end = { bold: 'All', light: 'the work.', cta: 'View every project', href: '#' }, style }) {
  useMotion();
  const vw = useVw();
  const desk = vw >= 1000;
  const sec = React.useRef(null), track = React.useRef(null), view = React.useRef(null), bar = React.useRef(null), cnt = React.useRef(null);
  const dist = React.useRef(0);

  React.useEffect(() => {
    const s = sec.current, tr = track.current, vp = view.current;
    if (!s || !tr) return undefined;
    const size = () => {
      if (innerWidth < 1000) { s.style.height = ''; tr.style.transform = ''; return; }
      dist.current = Math.max(0, tr.scrollWidth - innerWidth);
      s.style.height = innerHeight + dist.current + 'px';
    };
    const tick = () => {
      const isDesk = innerWidth >= 1000;
      let p;
      if (isDesk) {
        const r = s.getBoundingClientRect(), d = dist.current;
        p = d ? Math.min(1, Math.max(0, -r.top / d)) : 0;
        tr.style.transform = `translate3d(${(-p * d).toFixed(1)}px,0,0)`;
      } else {
        const max = vp ? vp.scrollWidth - vp.clientWidth : 0;
        p = max ? vp.scrollLeft / max : 0;
      }
      const cards = [...tr.querySelectorAll('[data-hcard]')], n = cards.length - 1;
      if (bar.current) bar.current.style.transform = `scaleX(${Math.max(1 / n, Math.min(1, (p * (n - 1) + 1) / n)).toFixed(3)})`;
      if (cnt.current) cnt.current.textContent = pad(Math.min(n, Math.round(p * (n - 1)) + 1));
      if (motionOff()) return;
      const w = innerWidth, k = document.documentElement.getAttribute('data-motion') === 'subtle' ? 0.5 : 1;
      cards.forEach((c) => {
        const b = c.getBoundingClientRect(), center = Math.max(-1, Math.min(1, (b.left + b.width / 2 - w / 2) / w));
        const img = c.querySelector('[data-himg]'), txt = c.querySelector('[data-htext]');
        if (img) img.style.transform = `translate3d(${(-center * 5 * k).toFixed(2)}%,0,0) scale(${(1 + Math.min(0.12, Math.abs(center) * 0.12) * k).toFixed(3)})`;
        if (txt) { const q = Math.min(1, Math.max(0, 1 - (b.left - w * 0.35) / (w * 0.5))); txt.style.opacity = isDesk ? q.toFixed(2) : 1; txt.style.transform = isDesk ? `translate3d(${((1 - q) * 80 * k).toFixed(1)}px,0,0)` : ''; }
      });
    };
    let raf = 0;
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; tick(); }); };
    const onResize = () => { size(); tick(); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    if (vp) vp.addEventListener('scroll', onScroll, { passive: true });
    const t1 = setTimeout(onResize, 60), t2 = setTimeout(onResize, 800);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onResize); if (vp) vp.removeEventListener('scroll', onScroll); clearTimeout(t1); clearTimeout(t2); };
  }, [items.length]);

  const cardH = { position: 'relative', flex: 'none', height: '100%', minHeight: desk ? 0 : '72vh', scrollSnapAlign: 'start', overflow: 'hidden' };
  return (
    <section id={id} ref={sec} style={{ position: 'relative', background: '#000', color: '#fff', fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ position: desk ? 'sticky' : 'relative', top: 0, height: desk ? '100vh' : 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 'clamp(20px,3vh,36px)', overflow: 'hidden', padding: 'clamp(104px,13vh,132px) 0 clamp(28px,5vh,56px)', boxSizing: 'border-box' }}>
        <div style={{ maxWidth: 2000, width: '100%', margin: '0 auto', padding: '0 clamp(20px,5vw,96px)', boxSizing: 'border-box', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px 24px' }}>
          <div>
            <div data-anim="up" style={{ ...EYEBROW, color: 'var(--up-green)', marginBottom: 18 }}>{eyebrow}</div>
            <Headline lines={[title, { text: titleLight, light: true }]} size="clamp(40px,5vw,80px)" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ flex: 'none', whiteSpace: 'nowrap', fontWeight: 700, fontSize: 13, letterSpacing: '0.2em' }}><span ref={cnt}>01</span> / {pad(items.length)}</div>
            <div style={{ position: 'relative', width: 'clamp(100px,14vw,200px)', height: 10, borderRadius: 999, background: 'rgba(255,255,255,.18)', overflow: 'hidden' }}>
              <div ref={bar} style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '100%', borderRadius: 999, background: 'var(--up-green)', transformOrigin: 'left center', transform: `scaleX(${items.length ? (1 / items.length).toFixed(2) : 1})` }} />
            </div>
          </div>
        </div>
        <div ref={view} style={{ flex: 1, minHeight: 0, overflowX: desk ? 'hidden' : 'auto', scrollSnapType: 'x mandatory', scrollPaddingInline: 'clamp(20px,5vw,96px)', scrollbarWidth: 'none' }}>
          <div ref={track} style={{ display: 'flex', gap: 'clamp(16px,2vw,32px)', height: '100%', padding: '0 clamp(20px,5vw,96px)', width: 'max-content', willChange: 'transform' }}>
            {items.map((w, i) => (
              <a key={i} href={w.href || '#'} data-hcard="1" style={{ ...cardH, display: 'block', width: desk ? 'min(72vw, 1180px)' : '84vw', background: '#111', color: '#fff', textDecoration: 'none' }}>
                <div data-himg="1" style={{ position: 'absolute', top: 0, bottom: 0, left: '-8%', right: '-8%', willChange: 'transform' }}>
                  {w.image ? <img src={w.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} /> : w.slot}
                </div>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,rgba(0,0,0,.78) 0%,rgba(0,0,0,.45) 42%,rgba(0,0,0,0) 72%)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', left: 'clamp(12px,1.6vw,24px)', top: 'clamp(4px,1vw,12px)', fontFamily: 'var(--up-font-display)', fontWeight: 800, fontSize: 'clamp(96px,14vw,240px)', lineHeight: 0.8, color: 'var(--up-green)', pointerEvents: 'none' }}>{w.n || pad(i + 1)}</div>
                <div data-htext="1" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: 'clamp(20px,2.6vw,44px)', display: 'flex', flexDirection: 'column', gap: 14, pointerEvents: 'none' }}>
                  <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--up-green)' }}>{w.tag}</div>
                  <div style={{ ...DISPLAY, fontWeight: 800, fontSize: 'clamp(40px,5.6vw,104px)', lineHeight: 0.88, maxWidth: '12ch' }}>{w.client}</div>
                  <p style={{ margin: 0, maxWidth: 440, fontWeight: 300, fontSize: 'clamp(16px,1.3vw,19px)', lineHeight: 1.4, textWrap: 'pretty' }}>{w.body}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 6, fontWeight: 700, fontSize: 14 }}><span>See the project</span><span style={{ width: 36, height: 10, borderRadius: 999, background: 'var(--up-green)' }} /></div>
                </div>
              </a>
            ))}
            {end && (
              <a href={end.href || '#'} data-hcard="1" style={{ ...cardH, width: desk ? 'min(34vw, 520px)' : '70vw', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 24, padding: 'clamp(20px,2.6vw,44px)', boxSizing: 'border-box', background: 'var(--up-green)', color: '#000', textDecoration: 'none' }}>
                <div style={{ ...DISPLAY, fontSize: 'clamp(40px,4.6vw,80px)', lineHeight: 0.89 }}><span style={{ display: 'block', fontWeight: 800 }}>{end.bold}</span><span style={{ display: 'block', fontWeight: 300 }}>{end.light}</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 15 }}><span>{end.cta}</span><span style={{ width: 36, height: 10, borderRadius: 999, background: '#000' }} /></div>
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
