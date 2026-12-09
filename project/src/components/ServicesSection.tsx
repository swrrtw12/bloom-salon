import { Check, Clock } from 'lucide-react';
import { SERVICES, type Service } from '@/data';

interface ServicesSectionProps {
  selected: Service[];
  onToggle: (service: Service) => void;
}

export function ServicesSection({ selected, onToggle }: ServicesSectionProps) {
  const isSelected = (s: Service) => selected.some((x) => x.id === s.id);

  return (
    <section className="mx-auto w-full max-w-2xl px-4 pb-14">
      <div className="mb-8 text-center">
        <h2 className="font-caps text-gold-metal text-4xl tracking-[0.12em] sm:text-5xl">Послуги</h2>
        <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="mt-3 text-sm text-champagne/50">Оберіть ритуали краси для вашого візиту</p>
      </div>

      <div className="flex flex-col gap-3.5">
        {SERVICES.map((service, i) => {
          const selectedNow = isSelected(service);
          return (
            <article
              key={service.id}
              className={`glass-card group relative overflow-hidden rounded-2xl p-4 transition-all duration-300 sm:p-5 ${
                selectedNow
                  ? 'ring-1 ring-gold/60 shadow-glow'
                  : 'hover:border-gold/45 hover:-translate-y-0.5'
              }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div
                className={`absolute inset-y-0 left-0 w-[3px] transition-all duration-300 ${
                  selectedNow ? 'bg-gradient-to-b from-gold-pale via-gold to-burgundy-bright' : 'bg-transparent'
                }`}
              />
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif-display text-xl font-semibold text-cream sm:text-2xl">
                    {service.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-champagne/55">
                    {service.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gold-soft/90">
                    <span className="font-semibold tracking-wide text-gold-pale">
                      {service.price.toLocaleString('uk-UA')} ₴
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={13} strokeWidth={1.75} />
                      {service.duration}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  aria-pressed={selectedNow}
                  aria-label={selectedNow ? 'Прибрати з запису' : 'Обрати послугу'}
                  onClick={() => onToggle(service)}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 active:scale-90 ${
                    selectedNow
                      ? 'border-gold/70 bg-gradient-to-b from-burgundy-bright to-burgundy text-gold-pale shadow-glow'
                      : 'border-gold/30 text-gold-soft hover:border-gold/60 hover:bg-burgundy/40'
                  }`}
                >
                  <Check size={18} strokeWidth={2.2} className={selectedNow ? '' : 'opacity-40'} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
