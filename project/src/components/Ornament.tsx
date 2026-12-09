import { useMemo } from 'react';

interface OrnamentProps {
  className?: string;
  width?: number;
}

/** Delicate golden vintage flourish divider (SVG). */
export function Ornament({ className = '', width = 220 }: OrnamentProps) {
  const id = useMemo(() => `orn-${Math.random().toString(36).slice(2, 8)}`, []);
  return (
    <svg
      viewBox="0 0 240 36"
      width={width}
      height={(width * 36) / 240}
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#C5A880" stopOpacity="0" />
          <stop offset="0.25" stopColor="#C5A880" />
          <stop offset="0.5" stopColor="#F3E5C3" />
          <stop offset="0.75" stopColor="#C5A880" />
          <stop offset="1" stopColor="#C5A880" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`} strokeWidth="1.4" strokeLinecap="round">
        {/* center diamond */}
        <path d="M120 10 L127 18 L120 26 L113 18 Z" fill="rgba(212,175,55,0.25)" />
        <circle cx="120" cy="18" r="2.2" fill="#F3E5C3" stroke="none" />
        {/* inner curls */}
        <path d="M104 18 C 100 12, 94 12, 92 17 C 90.5 21, 95 23, 97 20 C 99 17, 96 14, 92 15" />
        <path d="M136 18 C 140 12, 146 12, 148 17 C 149.5 21, 145 23, 143 20 C 141 17, 144 14, 148 15" />
        {/* long sweeping lines with curl ends */}
        <path d="M84 18 C 66 18, 52 14, 40 17 C 30 19.5, 22 17, 16 12 C 13 9.5, 15 6, 18 7.5 C 21 9, 19 12.5, 15.5 11.5" />
        <path d="M156 18 C 174 18, 188 14, 200 17 C 210 19.5, 218 17, 224 12 C 227 9.5, 225 6, 222 7.5 C 219 9, 221 12.5, 224.5 11.5" />
        {/* fine dots */}
        <circle cx="34" cy="15.5" r="1" fill="#C5A880" stroke="none" />
        <circle cx="206" cy="15.5" r="1" fill="#C5A880" stroke="none" />
        <circle cx="70" cy="17" r="0.8" fill="#C5A880" stroke="none" />
        <circle cx="170" cy="17" r="0.8" fill="#C5A880" stroke="none" />
      </g>
    </svg>
  );
}
