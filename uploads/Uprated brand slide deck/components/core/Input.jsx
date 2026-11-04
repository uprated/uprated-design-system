import React from 'react';

export function Input({ label, placeholder, value, onChange, ground = 'light', type = 'text', style }) {
  const dark = ground === 'dark';
  return (
    <label style={{ display: 'block', fontFamily: 'var(--up-font-text)', ...style }}>
      {label ? (
        <span
          style={{
            display: 'block',
            fontSize: 13,
            fontWeight: 300,
            letterSpacing: 'var(--up-track-label)',
            textTransform: 'uppercase',
            color: 'var(--up-text-label)',
            marginBottom: 10
          }}
        >
          {label}
        </span>
      ) : null}
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          background: 'transparent',
          border: 'none',
          borderBottom: `1px solid ${dark ? 'var(--up-rule-inverse)' : 'var(--up-rule-strong)'}`,
          borderRadius: 'var(--up-radius-none)',
          padding: '10px 0',
          fontFamily: 'var(--up-font-text)',
          fontWeight: 300,
          fontSize: 20,
          color: dark ? 'var(--up-text-inverse)' : 'var(--up-text)',
          outline: 'none'
        }}
      />
    </label>
  );
}
