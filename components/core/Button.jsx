import React from 'react';

const SIZES = {
  sm: { fontSize: 16, padding: '10px 22px' },
  md: { fontSize: 20, padding: '14px 30px' },
  lg: { fontSize: 26, padding: '18px 40px' }
};

const VARIANTS = {
  primary:   { background: 'var(--up-green)',    color: 'var(--up-black)', border: '1px solid var(--up-green)' },
  sapphire:  { background: 'var(--up-sapphire)', color: 'var(--up-white)', border: '1px solid var(--up-sapphire)' },
  solid:     { background: 'var(--up-black)',    color: 'var(--up-white)', border: '1px solid var(--up-black)' },
  outline:   { background: 'transparent',        color: 'var(--up-black)', border: '1px solid var(--up-black)' },
  ghostDark: { background: 'transparent',        color: 'var(--up-white)', border: '1px solid var(--up-grey-700)' }
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  disabled = false,
  onClick,
  style
}) {
  const [hover, setHover] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: 'var(--up-font-text)',
        fontWeight: 'var(--up-weight-action)',
        letterSpacing: 'var(--up-track-action)',
        textTransform: 'none',
        lineHeight: 1,
        cursor: disabled ? 'not-allowed' : 'pointer',
        borderRadius: shape === 'pill' ? 'var(--up-radius-pill)' : 'var(--up-radius-none)',
        opacity: disabled ? 0.35 : 1,
        transition: 'opacity 120ms ease, transform 120ms ease',
        transform: hover && !disabled ? 'translateY(-1px)' : 'none',
        ...v,
        ...s,
        ...style
      }}
    >
      {children}
    </button>
  );
}
