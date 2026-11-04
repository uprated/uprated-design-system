import React from 'react';

export function Lockup({ ground = 'dark', height = 92, src, style }) {
  const file = ground === 'dark' ? 'logo-white.png' : 'logo-black.png';
  return (
    <img
      src={src || `../../assets/${file}`}
      alt="Uprated"
      style={{ height, width: 'auto', display: 'block', ...style }}
    />
  );
}
