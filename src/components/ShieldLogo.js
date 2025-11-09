import React from 'react';

function ShieldLogo() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 760" width="640" height="760">
      <style>
        {`
          :root{
            --stroke:#0b1220;
            --top:#A0D240;      /* custom-green-yellow cube top face */
            --left:#8CBF2C;     /* custom-green-yellow cube left face */
            --right:#7AA824;    /* custom-green-yellow cube right face */
            --glow:#B8E066;     /* custom-green-yellow accent sweep */
            --bg:#0a0f1a;
          }
        `}
      </style>

      {/* Shield shape */}
      <defs>
        <path id="shield" d="M320 36  L540 126  V338
          C540 496 427 603 320 674
          C213 603 100 496 100 338 V126 Z" />

        {/* Isometric cube (tile size 28x24) */}
        <g id="cube" transform="translate(0,0)">
          {/* coordinates form a hex-like top, then two side faces */}
          {/* top */}
          <polygon points="14,0  28,8  14,16  0,8" fill="var(--top)"/>
          {/* right face */}
          <polygon points="28,8 28,24 14,32 14,16" fill="var(--right)"/>
          {/* left face */}
          <polygon points="0,8  0,24 14,32 14,16" fill="var(--left)"/>
        </g>

        {/* Repeating staggered isometric pattern */}
        {/* We stagger every other row by 14px (half width) and 12px vertical step */}
        <pattern id="voxel" width="28" height="24" patternUnits="userSpaceOnUse">
          <use href="#cube" x="0" y="0"/>
        </pattern>

        {/* Subtle highlight sweep across shield */}
        <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"  stopColor="var(--glow)" stopOpacity="0.0"/>
          <stop offset="45%" stopColor="var(--glow)" stopOpacity="0.18"/>
          <stop offset="60%" stopColor="var(--glow)" stopOpacity="0.06"/>
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0.0"/>
        </linearGradient>

        {/* Inner glow to lift cubes slightly */}
        <filter id="lift" x="-40%" y="-40%" width="180%" height="180%">
          <feDropShadow dx="0" dy="1.2" stdDeviation="1.2" floodColor="#000" floodOpacity="0.35"/>
        </filter>

        {/* Make a larger compound pattern by stacking rows */}
        <pattern id="voxelField" width="56" height="24" patternUnits="userSpaceOnUse">
          {/* row A */}
          <use href="#cube" x="0"  y="0"/>
          <use href="#cube" x="28" y="0"/>
          {/* row B (staggered half step down & right) */}
          <use href="#cube" x="14" y="12"/>
          <use href="#cube" x="42" y="12"/>
        </pattern>
      </defs>

      {/* background (optional, transparent by default) */}
      <rect width="100%" height="100%" fill="transparent"/>

      {/* Shield clipped cube field */}
      <clipPath id="clipShield"><use href="#shield"/></clipPath>
      <g clipPath="url(#clipShield)">
        {/* voxel fill */}
        <rect x="70" y="96" width="500" height="580" fill="url(#voxelField)" filter="url(#lift)"/>
        {/* accent sweep */}
        <use href="#shield" fill="url(#sweep)"/>
      </g>

      {/* Outer strokes */}
      <use href="#shield" fill="none" stroke="var(--stroke)" strokeWidth="10" strokeLinejoin="round"/>
      <use href="#shield" fill="none" stroke="white" strokeOpacity="0.05" strokeWidth="6"/>

      {/* Optional center emblem (minimal) */}
      <g transform="translate(320 360)">
        <path d="M-42,-6 L0,36 L42,-6" fill="none" stroke="white" strokeOpacity="0.12" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    </svg>
  );
}

export default ShieldLogo;