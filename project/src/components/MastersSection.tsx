import { Star } from 'lucide-react';
import { MASTERS, type Master } from '@/data';

interface MastersSectionProps {
  activeIndex: number;
  selectedMaster: Master | null;
  onSelect: (master: Master, slot?: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
}

export function MastersSection({
  activeIndex,
  selectedMaster,
  onSelect,
  onPrev,
  onNext,
  onTouchStart,
  onTouchEnd,
}: MastersSectionProps) {
  const count = MASTERS.length;
  const offsetOf = (i: number) => {
    let d = (i - activeIndex) % count;
    if (d > count / 2) d -= count;
    if (d < -count / 2) d += count;
    return d;
  };

  return (
    <section className="relative w-full overflow-hidden py-14">
      <div className="mb-6 px-4 text-center">
        <h2 className="font-caps text-gold-metal text-4xl tracking-[0.12em] sm:text-5xl">Майстри</h2>
        <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="mt-3 text-sm text-champagne/50">Руки, яким довіряють мистецтво краси</p>
      </div>

      <div
        className="relative flex h-[560px] items-center justify-center sm:h-[600px]"
        style={{ perspective: '1200px' }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {MASTERS.map((master, i) => {
          const offset = offsetOf(i);
          const abs = Math.abs(offset);
          const isActive = offset === 0;
          if (abs > 2) return null;

          return (
            <article
              key={master.id}
              className="absolute transition-all duration-500 ease-out"
              style={{
                transform: `translateX(${offset * 62}%) scale(${isActive ? 1 : 0.82}) translateZ(${
                  isActive ? 0 : -140
                }px)`,
                zIndex: 10 - abs,
                opacity: abs === 2 ? 0.25 : abs === 1 ? 0.55 : 1,
                filter: isActive ? 'none' : 'brightness(0.55) blur(1px)',
                pointerEvents: isActive ? 'auto' : 'none',
                width: 'min(88vw, 360px)',
              }}
            >
              <div
                className={`glass-card-strong rounded-arch p-5 pb-6 transition-shadow duration-500 ${
                  isActive ? 'shadow-glow' : ''
                }`}
              >
                {/* arch-framed portrait */}
                <div className="relative mx-auto w-44 sm:w-52">
                  <div className="rounded-arch overflow-hidden border border-gold/50 shadow-card">
                    <img
                      src={master.photo}
                      alt={`${master.name} — ${master.title}`}
                      className="aspect-[3/4] w-full object-cover"
                      draggable={false}
                    />
                  </div>
                  <div className="pointer-events-none absolute -inset-1.5 rounded-arch border border-gold/20" />
                </div>

                <div className="mt-4 text-center">
                  <h3 className="font-serif-display text-2xl font-semibold text-cream">
                    {master.name} — {master.title}
                  </h3>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-ink/60 px-3 py-1 text-sm text-gold-pale">
                    <Star size={14} className="fill-gold text-gold" />
                    {master.rating.toFixed(1)}
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-champagne/60">
                    {master.experience}. {master.about}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelect(master)}
                    className={`mt-4 w-full rounded-full border py-2.5 font-caps text-sm font-semibold tracking-[0.12em] transition-all duration-300 active:scale-95 ${
                      selectedMaster?.id === master.id
                        ? 'border-gold/70 bg-gradient-to-b from-burgundy-bright to-burgundy text-gold-pale shadow-glow'
                        : 'border-gold/40 text-gold-soft hover:border-gold/70 hover:bg-burgundy/50 hover:text-gold-pale'
                    }`}
                  >
                    {selectedMaster?.id === master.id ? 'Обрано' : 'Обрати майстра'}
                  </button>

                  {selectedMaster?.id === master.id && (
                    <div className="mt-3 animate-fade-up">
                      <p className="mb-2 font-caps text-xs tracking-[0.2em] text-champagne/70 uppercase">
                        Вільні віконця
                      </p>
                      <div className="flex flex-wrap justify-center gap-2">
                        {master.slots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => onSelect(master, slot)}
                            className="rounded-full border border-gold/40 px-4 py-1.5 text-sm text-gold-pale transition-all duration-200 hover:bg-gold/15 active:scale-95"
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {/* arrows */}
        <button
          type="button"
          aria-label="Попередній майстер"
          onClick={onPrev}
          className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-ink/70 text-gold-pale backdrop-blur transition-all duration-300 hover:border-gold hover:bg-burgundy active:scale-90 sm:left-[8%]"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Наступний майстер"
          onClick={onNext}
          className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-ink/70 text-gold-pale backdrop-blur transition-all duration-300 hover:border-gold hover:bg-burgundy active:scale-90 sm:right-[8%]"
        >
          ›
        </button>
      </div>

      {/* dots */}
      <div className="mt-2 flex justify-center gap-2">
        {MASTERS.map((m, i) => (
          <span
            key={m.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === activeIndex ? 'w-6 bg-gold' : 'w-1.5 bg-gold/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
