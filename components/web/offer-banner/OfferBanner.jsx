import React from 'react';
import { PillLink } from '../pill-link/PillLink.jsx';
import { Headline } from '../headline/Headline.jsx';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW } from '../shared.jsx';

export function OfferBanner({
  eyebrow = 'Free Revenue Leak Report',
  title = 'Where is your store',
  titleLight = 'leaking revenue?',
  body = 'A diagnosis in pounds, not a list of problems. Six leaks checked, the top three ranked, and the fixes worth doing first.',
  cta = 'Get your free report',
  href = '#',
  style
}) {
  useMotion();
  return (
    <section style={{ position: 'relative', background: '#000', color: '#fff', overflow: 'hidden', fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ position: 'relative', maxWidth: 2000, margin: '0 auto', padding: 'clamp(72px,8vw,128px) clamp(20px,5vw,96px)', boxSizing: 'border-box', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: '40px clamp(40px,6vw,120px)', alignItems: 'end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div data-anim="up" style={{ ...EYEBROW, color: 'var(--up-green)' }}>{eyebrow}</div>
          <Headline lines={[title, { text: titleLight, light: true }]} size="clamp(40px,5.6vw,96px)" />
        </div>
        <div data-anim="up" style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 520 }}>
          <p style={{ margin: 0, fontWeight: 300, fontSize: 'clamp(18px,1.5vw,22px)', lineHeight: 1.4, textWrap: 'pretty' }}>{body}</p>
          <PillLink href={href} size="lg" style={{ alignSelf: 'flex-start' }}>{cta}</PillLink>
        </div>
      </div>
    </section>
  );
}
