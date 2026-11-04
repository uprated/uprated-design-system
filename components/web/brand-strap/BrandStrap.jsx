import React from 'react';

export function BrandStrap({ bold = 'Clarity when you need it.', light = 'Momentum when it matters.', duration = 30, style }) {
  const p = <span style={{ flex: 'none', width: 'clamp(44px,4vw,68px)', height: 'clamp(12px,1.1vw,18px)', borderRadius: 999, background: 'var(--up-green)' }} />;
  return (
    <div role="img" aria-label={`${bold} ${light}`} style={{ background: '#000', color: '#fff', overflow: 'hidden', padding: 'clamp(28px,3.4vw,52px) 0', ...style }}>
      <div className="upw-loop" style={{ display: 'flex', width: 'max-content', animationDuration: `${duration}s` }}>
        {[0, 1, 2, 3].map((k) => (
          <span key={k} aria-hidden="true" style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 'clamp(20px,2.4vw,40px)', paddingRight: 'clamp(20px,2.4vw,40px)', fontFamily: 'var(--up-font-display)', textTransform: 'uppercase', letterSpacing: 0, lineHeight: 0.89, fontSize: 'clamp(32px,4.4vw,72px)', whiteSpace: 'nowrap' }}>
            <span style={{ fontWeight: 800 }}>{bold}</span>{p}<span style={{ fontWeight: 300 }}>{light}</span>{p}
          </span>
        ))}
      </div>
    </div>
  );
}
