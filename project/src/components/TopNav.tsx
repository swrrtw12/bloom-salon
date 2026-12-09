import { useEffect, useState } from 'react';
import type { Page } from '@/data';

const LINKS: { id: Page; label: string }[] = [
  { id: 'services', label: 'Послуги' },
  { id: 'masters', label: 'Майстри' },
  { id: 'reviews', label: 'Відгуки' },
];

interface TopNavProps {
  page: Page;
  onNavigate: (page: Page) => void;
}

export function TopNav({ page, onNavigate }: TopNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 top-0 z-40 flex justify-center transition-all duration-500 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <nav
        className={`flex items-center gap-1 rounded-full border border-gold/30 bg-gradient-to-b from-burgundy to-burgundy-deep p-1.5 shadow-card transition-all duration-500 ${
          scrolled ? 'backdrop-blur-md' : ''
        }`}
        style={{ minWidth: 300 }}
      >
        {LINKS.map((link) => {
          const active = page === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`relative rounded-full px-5 py-2 font-caps text-sm font-semibold tracking-[0.14em] transition-all duration-300 sm:px-7 sm:text-base ${
                active
                  ? 'bg-gradient-to-b from-burgundy-bright to-burgundy text-gold-pale shadow-[inset_0_1px_0_rgba(243,229,195,0.25),0_4px_14px_rgba(0,0,0,0.45)] ring-1 ring-gold/40'
                  : 'text-champagne/70 hover:text-gold-pale'
              }`}
            >
              {link.label}
              {active && (
                <span className="absolute inset-x-6 -bottom-px h-px bg-gradient-to-r from-transparent via-gold-pale to-transparent" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
