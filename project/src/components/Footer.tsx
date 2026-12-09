import { Clock, Instagram, MapPin, Phone, Send } from 'lucide-react';
import { Ornament } from './Ornament';

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-4 pb-6 pt-4">
      <div className="flex justify-center py-6">
        <Ornament width={260} />
      </div>

      <section id="contacts" className="text-center">
        <h2 className="font-caps text-gold-metal text-3xl tracking-[0.12em] sm:text-4xl">Контакти</h2>

        <div className="mt-6 flex flex-col items-center gap-4 text-sm text-champagne/75">
          <a
            href="https://maps.google.com/?q=Дніпро,+проспект+Слобожанський,+42"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-pale"
          >
            <MapPin size={16} className="text-gold-soft" />
            м. Дніпро, просп. Слобожанський, 42
          </a>
          <span className="inline-flex items-center gap-2.5">
            <Clock size={16} className="text-gold-soft" />
            Щодня: 09:00 – 20:00
          </span>
          <a
            href="tel:+380671234567"
            className="inline-flex items-center gap-2.5 transition-colors hover:text-gold-pale"
          >
            <Phone size={16} className="text-gold-soft" />
            +38 (067) 123-45-67
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 text-gold-soft transition-all duration-300 hover:border-gold hover:bg-burgundy/50 hover:text-gold-pale active:scale-90"
          >
            <Instagram size={18} />
          </a>
          <a
            href="https://t.me"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 text-gold-soft transition-all duration-300 hover:border-gold hover:bg-burgundy/50 hover:text-gold-pale active:scale-90"
          >
            <Send size={18} />
          </a>
        </div>

        <p className="font-script mt-8 text-2xl text-gold/60">Bloom</p>
        <p className="mt-1 text-[11px] tracking-[0.2em] text-champagne/30 uppercase">
          Салон краси · Дніпро
        </p>
      </section>
    </footer>
  );
}
