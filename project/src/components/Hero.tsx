import { Ornament } from './Ornament';
import { HERO_IMAGE } from '@/data';

export function Hero() {
  return (
    <header className="relative flex min-h-[86vh] flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-16 text-center">
      {/* backdrop */}
      <div className="absolute inset-0 -z-10">
        <img
          src={HERO_IMAGE}
          alt=""
          className="animate-slow-zoom h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,transparent,rgba(20,20,20,0.92))]" />
      </div>

      <Ornament width={230} className="animate-fade-up drop-shadow-glow" />

      <h1
        className="font-script animate-fade-up text-gold-metal mt-6 text-[clamp(4.5rem,18vw,9rem)] leading-none"
        style={{ animationDelay: '120ms' }}
      >
        Bloom
      </h1>

      <Ornament width={230} className="animate-fade-up -mt-2 rotate-180 drop-shadow-glow" />

      <p
        className="font-serif-display animate-fade-up mt-6 text-lg tracking-[0.35em] text-champagne/85 uppercase sm:text-xl"
        style={{ animationDelay: '260ms' }}
      >
        Світ вашої естетики
      </p>

      <p
        className="animate-fade-up mt-4 max-w-md text-sm leading-relaxed text-champagne/55"
        style={{ animationDelay: '380ms' }}
      >
        Салон краси у стилі старого світу: делікатні ритуали краси, винні відтінки та золото
        кожної деталі.
      </p>
    </header>
  );
}
