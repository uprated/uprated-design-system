import React from 'react';
import { useMotion } from '../motion/Motion.jsx';
import { DISPLAY } from '../shared.jsx';

const SIZES = { h1: 'clamp(48px,7.6vw,128px)', h2: 'clamp(44px,6vw,96px)', split: 'clamp(44px,5.6vw,92px)', close: 'clamp(52px,8vw,140px)', faq: 'clamp(40px,4.6vw,76px)' };

export function Headline({ lines = [], as = 'h2', size = 'h2', color, anim = true, style }) {
  useMotion();
  const Tag = as;
  return (
    <Tag data-anim={anim ? 'lines' : undefined} style={{ margin: 0, ...DISPLAY, lineHeight: 0.89, fontSize: SIZES[size] || size, color, ...style }}>
      {lines.map((l, i) => {
        const o = typeof l === 'string' ? { text: l } : l;
        return <span key={i} style={{ display: 'block', fontWeight: o.light ? 300 : 800, color: o.color, whiteSpace: o.nowrap ? 'nowrap' : undefined }}>{o.text}</span>;
      })}
    </Tag>
  );
}
