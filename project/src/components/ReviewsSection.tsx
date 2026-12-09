import { Star } from 'lucide-react';
import { REVIEWS } from '@/data';

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={
            i < rating ? 'fill-gold text-gold' : 'text-champagne/25'
          }
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-14">
      <div className="mb-8 text-center">
        <h2 className="font-caps text-gold-metal text-4xl tracking-[0.12em] sm:text-5xl">Відгуки</h2>
        <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <p className="mt-3 text-sm text-champagne/50">Слова наших гостей</p>
      </div>

      <div className="flex flex-col gap-4">
        {REVIEWS.map((review) => (
          <article
            key={review.id}
            className="glass-card relative rounded-2xl p-5 transition-all duration-300 hover:border-gold/45"
          >
            <span className="font-serif-display pointer-events-none absolute right-5 top-2 text-6xl leading-none text-gold/15 select-none">
              ”
            </span>
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-serif-display text-lg font-semibold text-cream">
                  {review.author}
                </h3>
                <p className="mt-0.5 text-xs text-gold-soft/80">
                  {review.service} · {review.master}
                </p>
              </div>
              <Stars rating={review.rating} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-champagne/70">{review.text}</p>
            <p className="mt-3 font-caps text-[11px] tracking-[0.18em] text-champagne/35 uppercase">
              {review.date}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
