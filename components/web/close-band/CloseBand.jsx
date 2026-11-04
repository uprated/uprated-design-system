import React from 'react';
import { FlowMark } from '../../brand/FlowMark.jsx';
import { useMotion, motionOff } from '../motion/Motion.jsx';
import { EYEBROW, DISPLAY } from '../shared.jsx';

export function CloseBand({ id = 'contact', title = "Let's talk about", rotate = ["what's next.", 'your launch.', 'your growth.', 'the plan.'], titleLight, choicesLabel = 'So, where are you at?', choices, flowOpacity = 1, style }) {
  useMotion();
  const word = React.useRef(null);
  React.useEffect(() => {
    if (!rotate || rotate.length < 2) return undefined;
    let i = 0;
    const id = setInterval(() => {
      const el = word.current;
      if (!el || motionOff()) return;
      i = (i + 1) % rotate.length;
      el.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-105%)', opacity: 0 }], { duration: 420, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).onfinish = () => {
        el.textContent = rotate[i];
        el.animate([{ transform: 'translateY(105%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' });
      };
    }, 2600);
    return () => clearInterval(id);
  }, [rotate && rotate.join('|')]);

  return (
    <section id={id} style={{ position: 'relative', background: 'var(--up-green)', color: '#000', overflow: 'hidden', fontFamily: 'var(--up-font-text)', ...style }}>
      <div data-flow="1" style={{ position: 'absolute', right: 0, top: '-15%', height: '130%', aspectRatio: '886/942', transform: 'translateX(38%)', pointerEvents: 'none' }}>
        <div style={{ width: '100%', height: '100%' }}><FlowMark path="a" color="#000" width="100%" height="100%" opacity={flowOpacity} /></div>
      </div>
      <div style={{ position: 'relative', maxWidth: 2000, margin: '0 auto', padding: 'clamp(80px,10vw,160px) clamp(20px,5vw,96px)', boxSizing: 'border-box' }}>
        <h2 data-anim="lines" style={{ margin: 0, maxWidth: choices ? '80%' : undefined, ...DISPLAY, lineHeight: 0.89, fontSize: 'clamp(52px,8vw,140px)' }}>
          <span style={{ display: 'block', fontWeight: 800 }}>{title}</span>
          {rotate && rotate.length
            ? <span style={{ display: 'block', fontWeight: 300, overflow: 'hidden', paddingBottom: '0.08em' }}><span ref={word} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>{rotate[0]}</span></span>
            : <span style={{ display: 'block', fontWeight: 300 }}>{titleLight}</span>}
        </h2>
        {choices && choices.length > 0 && (
          <div data-anim="up" style={{ display: 'flex', flexDirection: 'column', gap: 28, marginTop: 'clamp(48px,5vw,80px)' }}>
            <div style={EYEBROW}>{choicesLabel}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))', gap: 16, maxWidth: 1100 }}>
              {choices.map((c, k) => (
                <a key={k} href={c.href || '#'} className="upw-choice" style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: 'clamp(24px,3vw,40px)', boxShadow: 'inset 0 0 0 1px #000', color: '#000', background: 'var(--up-green)', textDecoration: 'none' }}>
                  <span style={{ ...DISPLAY, fontSize: 'clamp(34px,3.6vw,60px)', lineHeight: 0.89 }}><span style={{ display: 'block', fontWeight: 300 }}>{c.lead || 'I need'}</span><span style={{ display: 'block', fontWeight: 800 }}>{c.word}</span></span>
                  <span style={{ fontWeight: 300, fontSize: 'clamp(17px,1.4vw,19px)', lineHeight: 1.4, maxWidth: 380 }}>{c.line}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 15 }}><span>{c.cta}</span><span aria-hidden="true" style={{ width: 36, height: 10, borderRadius: 999, background: 'currentColor' }} /></span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
