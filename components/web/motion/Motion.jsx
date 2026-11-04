import React from 'react';

// Web motion runtime, ported from the live site's scan() / parallax().
// Entrances use the Web Animations API, prepared paused and played once on entry.
let started = false;
const EASE = 'cubic-bezier(.2,.7,.2,1)';
const EASE_LINES = 'cubic-bezier(.16,1,.3,1)';

function mode(el) {
  if (typeof window === 'undefined') return 'off';
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off';
  const host = el && el.closest ? el.closest('[data-motion]') : null;
  return (host || document.documentElement).getAttribute('data-motion') || 'strong';
}

export function initMotion() {
  if (started || typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
  started = true;
  const root = document.documentElement;
  if (!root.hasAttribute('data-motion')) root.setAttribute('data-motion', 'strong');
  const seen = new WeakSet();
  const flowSeen = new WeakSet();
  const tilts = new Set();

  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    (e.target.__play || []).forEach((f) => f());
  }), { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  const prep = (el, kf, opts) => {
    const a = el.animate(kf, { fill: 'both', easing: EASE, ...opts });
    a.pause(); a.currentTime = 0;
    a.onfinish = () => a.cancel();
    return () => a.play();
  };
  const observe = (host, plays) => { host.__play = plays; io.observe(host); };

  function count(el) {
    const flag = el.getAttribute('data-count');
    const numeric = flag && flag !== '1' && !isNaN(parseFloat(flag));
    const orig = numeric ? (el.getAttribute('data-prefix') || '') + flag + (el.getAttribute('data-suffix') || '') : el.textContent;
    const m = orig.match(/^([^\d]*)([\d.]+)(.*)$/);
    if (!m) return;
    const target = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length;
    el.textContent = m[1] + (0).toFixed(dec) + m[3];
    observe(el, [() => {
      const t0 = performance.now(), d = 1600;
      const step = (now) => {
        const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 4);
        el.textContent = p < 1 ? m[1] + (target * e).toFixed(dec) + m[3] : orig;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }]);
  }

  function scan() {
    document.querySelectorAll('[data-anim]').forEach((el) => {
      if (seen.has(el)) return;
      const t = el.dataset.anim;
      if (t === 'stagger' && !el.children.length) return;
      seen.add(el);
      const md = mode(el);
      if (md === 'off') return;
      const s = md === 'subtle' ? 0.45 : 1;
      if (t === 'up') observe(el, [prep(el, [{ opacity: 0, transform: `translateY(${56 * s}px)` }, { opacity: 1, transform: 'none' }], { duration: 900, delay: 120 })]);
      if (t === 'lines') observe(el, [...el.children].map((c, i) => prep(c, [
        { clipPath: 'inset(0 0 100% 0)', transform: `translateY(${0.6 * s}em) skewY(${4 * s}deg)`, opacity: 0 },
        { clipPath: 'inset(0 0 -20% 0)', transform: 'none', opacity: 1 }], { duration: 1100, delay: 140 * i, easing: EASE_LINES })));
      if (t === 'stagger') observe(el, [...el.children].map((c, i) => prep(c, [{ opacity: 0, transform: `translateY(${70 * s}px)` }, { opacity: 1, transform: 'none' }], { duration: 850, delay: 90 * i })));
      if (t === 'wipe') observe(el, [prep(el, [{ clipPath: 'inset(100% 0 0 0)', transform: `scale(${1 + 0.12 * s})` }, { clipPath: 'inset(0 0 0 0)', transform: 'none' }], { duration: 1400, easing: 'cubic-bezier(.7,0,.2,1)' })]);
    });
    document.querySelectorAll('[data-count]').forEach((el) => {
      if (seen.has(el) || !el.textContent) return;
      seen.add(el);
      if (mode(el) !== 'off') count(el);
    });
    document.querySelectorAll('[data-flow] path').forEach((p) => {
      if (flowSeen.has(p)) return;
      flowSeen.add(p);
      const md = mode(p);
      if (md === 'off') return;
      const len = p.getTotalLength();
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
      observe(p.closest('[data-flow]'), [() => p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: md === 'subtle' ? 2600 : 3200, easing: 'cubic-bezier(.65,0,.25,1)', fill: 'forwards' })]);
    });
    document.querySelectorAll('[data-tilt]').forEach((el) => tilts.add(el));
  }

  // Scroll-linked: pill images grow inside headlines, flow graphic drifts, flanking images tilt.
  function parallax() {
    const vh = innerHeight;
    document.querySelectorAll('[data-pill]').forEach((el) => {
      if (mode(el) === 'off') return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const p = Math.max(0, Math.min(1, (vh * 0.95 - r.top) / (vh * 0.55)));
      el.style.width = (0.3 + 1.9 * (1 - Math.pow(1 - p, 3))).toFixed(3) + 'em';
    });
    document.querySelectorAll('[data-flow] svg').forEach((svg) => {
      const md = mode(svg);
      if (md === 'off') return;
      const k = md === 'subtle' ? 0.06 : 0.16;
      const r = svg.parentElement.parentElement.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const c = r.top + r.height / 2 - vh / 2;
      svg.style.translate = `0 ${(-c * k).toFixed(1)}px`;
      svg.style.rotate = `${(c * k * 0.02).toFixed(2)}deg`;
    });
    tilts.forEach((el) => {
      if (!el.isConnected) { tilts.delete(el); return; }
      const md = mode(el);
      const t = md === 'off' ? 0 : md === 'subtle' ? 0.45 : 1;
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      const d = parseFloat(el.getAttribute('data-tilt')) || 1;
      el.style.transform = t ? `translate3d(0, ${(p * 60 * t).toFixed(1)}px, 0) rotate(${(p * d * 5 * t).toFixed(2)}deg)` : '';
    });
  }

  scan();
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(); parallax(); });
  }).observe(document.body, { childList: true, subtree: true });
  let raf = 0;
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; parallax(); }); }, { passive: true });
  parallax();
}

export function useMotion() {
  React.useEffect(() => { initMotion(); }, []);
}

export function Motion({ level = 'strong' }) {
  React.useEffect(() => {
    document.documentElement.setAttribute('data-motion', level);
    initMotion();
  }, [level]);
  return null;
}

export function motionOff() {
  return mode(null) === 'off';
}
