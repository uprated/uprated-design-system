import React from 'react';
import { Button } from '../../core/Button.jsx';
import { Input } from '../../core/Input.jsx';
import { Headline } from '../headline/Headline.jsx';
import { useMotion } from '../motion/Motion.jsx';
import { EYEBROW, DISPLAY } from '../shared.jsx';

const FIELDS = [{ label: 'Name', placeholder: 'Your name' }, { label: 'Email', type: 'email', placeholder: 'you@brand.com' }, { label: 'Current store', placeholder: 'yourbrand.com' }];

export function EnquiryForm({
  id = 'enquire',
  ground: gName = 'light',
  eyebrow = 'Enquire',
  title,
  titleLight,
  lead = "Tell us where you are and where you want to be. We'll come back within a day with an honest view of what it takes.",
  sub = "A short call, no obligation. You'll speak to the people who'd do the work.",
  chipsLabel = 'I need',
  options = ['A new store', 'A redesign', 'A migration', 'Growth', 'Something else'],
  fields = FIELDS,
  submitLabel = 'Send enquiry',
  note,
  successTitle = "Thanks. It's on its way.",
  successBody = "We'll be back to you shortly.",
  style
}) {
  useMotion();
  const dark = gName === 'dark';
  const [pick, setPick] = React.useState(0);
  const [done, setDone] = React.useState(false);
  const label = { ...EYEBROW, color: dark ? 'var(--up-text-muted-inverse)' : '#000', marginBottom: 14 };
  return (
    <section id={id} style={{ background: dark ? '#000' : '#fff', color: dark ? '#fff' : '#000', borderTop: dark ? 0 : '1px solid var(--up-grey-200)', fontFamily: 'var(--up-font-text)', ...style }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(auto-fit,minmax(min(100%,${dark ? 440 : 420}px),1fr))`, gap: dark ? '56px clamp(40px,6vw,120px)' : '48px clamp(32px,5vw,96px)', alignItems: 'start', maxWidth: 2000, margin: '0 auto', padding: dark ? 'clamp(80px,10vw,160px) clamp(20px,5vw,96px)' : 'clamp(80px,9vw,140px) clamp(20px,5vw,96px)', boxSizing: 'border-box' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: title ? 28 : 0 }}>
          <div data-anim="up" style={{ ...EYEBROW, color: dark ? 'var(--up-green)' : 'var(--up-grey-500)', marginBottom: title ? 0 : 24 }}>{eyebrow}</div>
          {title && <Headline lines={[].concat(title).concat(titleLight ? [{ text: titleLight, light: true }] : [])} size="clamp(40px,5.2vw,88px)" />}
          {lead && <p data-anim="up" style={title ? { margin: 0, maxWidth: 460, fontWeight: 300, fontSize: 'clamp(18px,1.5vw,21px)', lineHeight: 1.4, textWrap: 'pretty' } : { margin: '0 0 24px', maxWidth: 480, fontWeight: 300, fontSize: 'clamp(22px,2vw,30px)', lineHeight: 1.3, textWrap: 'pretty' }}>{lead}</p>}
          {sub && <p data-anim="up" style={{ margin: 0, maxWidth: title ? 460 : 440, fontWeight: 300, fontSize: title ? 16 : 19, lineHeight: title ? 1.45 : 1.4, color: dark ? 'var(--up-grey-ink-dark)' : 'var(--up-grey-600)' }}>{sub}</p>}
        </div>
        {done ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24, paddingTop: 28, borderTop: `1px solid ${dark ? 'var(--up-green)' : '#111'}` }}>
            <span style={{ ...DISPLAY, fontWeight: 800, fontSize: 'clamp(34px,3.6vw,56px)', lineHeight: 0.89, color: dark ? 'var(--up-green)' : 'var(--up-sapphire)' }}>{successTitle}</span>
            <p style={{ margin: 0, maxWidth: 480, fontWeight: 300, fontSize: 'clamp(18px,1.5vw,21px)', lineHeight: 1.45, textWrap: 'pretty' }}>{successBody}</p>
            <a href={`#${id}`} onClick={() => setDone(false)} style={{ alignSelf: 'flex-start', display: 'inline-flex', alignItems: 'center', gap: 12, minHeight: 44, fontWeight: 700, fontSize: 15, color: 'inherit', textDecoration: 'none' }}>Edit my details</a>
          </div>
        ) : (
          <div data-anim={dark ? 'up' : undefined} style={{ display: 'flex', flexDirection: 'column', gap: dark ? 30 : 28 }}>
            {!dark && options && options.length > 0 && (
              <div>
                <div style={label}>{chipsLabel}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>{options.map((o, i) => <Button key={o} size="sm" variant={pick === i ? 'solid' : 'outline'} onClick={() => setPick(i)}>{o}</Button>)}</div>
              </div>
            )}
            {fields.map((f) => <Input key={f.label} ground={dark ? 'dark' : 'light'} label={f.label} type={f.type} placeholder={f.placeholder} />)}
            {dark && options && options.length > 0 && (
              <div>
                <div style={label}>{chipsLabel}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>{options.map((o, i) => <Button key={o} size="sm" variant={pick === i ? 'primary' : 'ghostDark'} onClick={() => setPick(i)}>{o}</Button>)}</div>
              </div>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 24px', paddingTop: 8 }}>
              <Button variant={dark ? 'primary' : 'sapphire'} size="lg" onClick={() => setDone(true)}>{submitLabel}</Button>
              {note && <span style={{ fontWeight: 300, fontSize: 15, color: dark ? 'var(--up-grey-ink-dark)' : 'var(--up-grey-600)' }}>{note}</span>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
