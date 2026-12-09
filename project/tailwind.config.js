import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141414',
        inksoft: '#1d1a19',
        burgundy: {
          DEFAULT: '#6E1423',
          bright: '#8C1A2E',
          deep: '#520E1A',
        },
        gold: {
          DEFAULT: '#D4AF37',
          soft: '#C5A880',
          pale: '#E8CF9A',
        },
        champagne: '#EADFC8',
        cream: '#F3EDE0',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        caps: ['"Cormorant SC"', 'serif'],
        script: ['"Pinyon Script"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 32px rgba(212, 175, 55, 0.22)',
        card: '0 18px 44px rgba(0, 0, 0, 0.55)',
      },
      borderRadius: {
        arch: '999px 999px 18px 18px',
      },
    },
  },
  plugins: [],
} satisfies Config;
