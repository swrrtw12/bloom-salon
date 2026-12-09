import { Calendar, Phone, Send, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { type Master, type Service } from '@/data';

export type PaymentMethod = 'on_site' | 'online';

interface BookingBarProps {
  services: Service[];
  master: Master | null;
  time: string | null;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export function BookingBar({ services, master, time, open, onOpen, onClose }: BookingBarProps) {
  const total = services.reduce((sum, s) => sum + s.price, 0);

  return (
    <>
      {/* floating quick-contact icons above the right side of the bar */}
      <div className="fixed bottom-24 right-4 z-40 flex flex-col gap-2.5 sm:bottom-24 sm:right-6">
        <a
          href="https://t.me"
          target="_blank"
          rel="noreferrer"
          aria-label="Telegram"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/85 text-gold-pale shadow-card backdrop-blur transition-all duration-300 hover:bg-burgundy active:scale-90"
        >
          <Send size={17} />
        </a>
        <a
          href="tel:+380671234567"
          aria-label="Подзвонити"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-ink/85 text-gold-pale shadow-card backdrop-blur transition-all duration-300 hover:bg-burgundy active:scale-90"
        >
          <Phone size={17} />
        </a>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-6 sm:pb-4">
        <div className="glass-card-strong mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-2xl px-4 py-3 shadow-card sm:rounded-full sm:px-6">
          <div className="min-w-0">
            <p className="font-serif-display text-lg font-semibold text-gold-pale sm:text-xl">
              Всього: {total.toLocaleString('uk-UA')} ₴
            </p>
            <p className="truncate text-[11px] text-champagne/55">
              {services.length > 0
                ? `${services.length} ${services.length === 1 ? 'послуга' : 'послуги'}${
                    master ? ` · ${master.name}` : ''
                  }${time ? ` · ${time}` : ''}`
                : 'Послуги не обрано'}
            </p>
          </div>
          <button
            type="button"
            onClick={onOpen}
            disabled={services.length === 0}
            className="shrink-0 rounded-full bg-gradient-to-b from-burgundy-bright to-burgundy-deep px-5 py-3 font-caps text-xs font-bold tracking-[0.14em] text-gold-pale ring-1 ring-gold/40 transition-all duration-300 enabled:hover:shadow-glow enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:px-7 sm:text-sm"
          >
            ПІДТВЕРДИТИ ЗАПИС
          </button>
        </div>
      </div>

      {open && <BookingModal services={services} master={master} time={time} onClose={onClose} />}
    </>
  );
}

function tomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function BookingModal({
  services,
  master,
  time: initialTime,
  onClose,
}: {
  services: Service[];
  master: Master | null;
  time: string | null;
  onClose: () => void;
}) {
  const [payment, setPayment] = useState<PaymentMethod>('on_site');
  const [date, setDate] = useState(tomorrow());
  const [time, setTime] = useState<string | null>(initialTime);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [slots, setSlots] = useState<string[]>(master?.slots ?? []);

  const total = services.reduce((sum, s) => sum + s.price, 0);
  const masterName = master ? master.name : '';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!master) {
      setSlots([]);
      return;
    }
    // availability refreshes per chosen date; demo slots stay stable per master
    setSlots(master.slots);
  }, [master, date]);

  const submit = async () => {
    if (!time || status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch(`${supabaseUrl}/rest/v1/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          service_name: services.map((s) => s.name).join(', '),
          service_price: total,
          master_name: masterName,
          date,
          time,
          payment_method: payment,
          client_name: name.trim() || null,
          client_phone: phone.trim() || null,
        }),
      });
      if (!res.ok) throw new Error(`Request failed (${res.status})`);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  };

  const canSubmit = Boolean(time) && status !== 'sending';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div id="booking-modal-root" className="contents">
        <div
          className="glass-card-strong animate-fade-up max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl border-b-0 p-6 sm:rounded-3xl sm:border-b"
        >
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="font-caps text-gold-metal text-2xl tracking-[0.1em]">Ваш запис</h3>
              <p className="mt-1 text-xs text-champagne/55">
                {services.map((s) => s.name).join(' · ')}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрити"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-gold-soft transition-colors hover:bg-burgundy/50 hover:text-gold-pale"
            >
              <X size={16} />
            </button>
          </div>

          {status === 'done' ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-burgundy/40 shadow-glow">
                <Calendar size={26} className="text-gold-pale" />
              </div>
              <p className="font-serif-display mt-5 text-2xl font-semibold text-cream">
                Вітаємо! Вас записано.
              </p>
              <p className="mt-2 text-sm text-champagne/60">
                {master ? `${master.name}` : 'Майстер салону'} чекатиме на вас {date}
                {time ? ` о ${time}` : ''}. Ми надішлемо нагадування.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 rounded-full bg-gradient-to-b from-burgundy-bright to-burgundy-deep px-8 py-3 font-caps text-sm font-bold tracking-[0.12em] text-gold-pale ring-1 ring-gold/40 transition-all active:scale-95"
              >
                ЧУДОВО
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {/* date + time */}
              <div>
                <label className="mb-1.5 block font-caps text-xs tracking-[0.18em] text-champagne/70 uppercase">
                  Дата
                </label>
                <input
                  type="date"
                  value={date}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setTime(null);
                  }}
                  className="w-full rounded-xl border border-gold/30 bg-ink/70 px-4 py-2.5 text-sm text-cream outline-none transition-colors focus:border-gold/60 [color-scheme:dark]"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-caps text-xs tracking-[0.18em] text-champagne/70 uppercase">
                  Вільні віконця {master ? `· ${master.name}` : ''}
                </label>
                {slots.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`rounded-full border px-4 py-1.5 text-sm transition-all duration-200 active:scale-95 ${
                          time === slot
                            ? 'border-gold/70 bg-gradient-to-b from-burgundy-bright to-burgundy text-gold-pale shadow-glow'
                            : 'border-gold/30 text-gold-soft hover:border-gold/60'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-champagne/50">
                    На цю дату віконця вже зайняті — оберіть інший день або зателефонуйте нам.
                  </p>
                )}
              </div>

              {/* contacts */}
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ваше імʼя"
                  className="w-full rounded-xl border border-gold/30 bg-ink/70 px-4 py-2.5 text-sm text-cream placeholder:text-champagne/35 outline-none transition-colors focus:border-gold/60"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Телефон"
                  className="w-full rounded-xl border border-gold/30 bg-ink/70 px-4 py-2.5 text-sm text-cream placeholder:text-champagne/35 outline-none transition-colors focus:border-gold/60"
                />
              </div>

              {/* payment */}
              <div>
                <label className="mb-1.5 block font-caps text-xs tracking-[0.18em] text-champagne/70 uppercase">
                  Оплата
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'on_site', label: 'Оплата на місці' },
                      { id: 'online', label: 'Apple Pay / Картка' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPayment(opt.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-medium transition-all duration-200 active:scale-95 ${
                        payment === opt.id
                          ? 'border-gold/70 bg-burgundy/50 text-gold-pale shadow-glow'
                          : 'border-gold/25 text-champagne/60 hover:border-gold/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {status === 'error' && (
                <p className="rounded-xl border border-burgundy-bright/60 bg-burgundy-deep/40 px-4 py-2.5 text-xs text-champagne/80">
                  Не вдалося надіслати запис. Спробуйте ще раз або зателефонуйте нам.
                </p>
              )}

              <button
                type="button"
                onClick={submit}
                disabled={!canSubmit}
                className="mt-1 rounded-full bg-gradient-to-b from-burgundy-bright to-burgundy-deep py-3.5 font-caps text-sm font-bold tracking-[0.14em] text-gold-pale ring-1 ring-gold/40 transition-all duration-300 enabled:hover:shadow-glow enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {status === 'sending'
                  ? 'НАДСИЛАЄМО…'
                  : `ПІДТВЕРДИТИ · ${total.toLocaleString('uk-UA')} ₴`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
