# Project memory

## Product intent & audience

- Single-page booking website for a luxury beauty salon "Bloom" (brand name only, kept in English); all other UI text strictly Ukrainian.
- Mobile-first web app (Vite + React). Core flows: browse services, pick a master via carousel, add to booking, confirm via modal (date, time slot, name/phone, payment option: "Оплата на місці" or online Apple Pay/Картка).
- Sections: Послуги (services with ₴ prices + duration + selection toggle), Майстри (cover-flow carousel with ratings, bios, "Вільні віконця" time slots + date picker), Відгуки (testimonial cards), Контакти footer.
- Booking confirmations persist to a Supabase `bookings` table via VITE-prefixed env keys.

## Brand personality & voice

- Luxury, romantic, "Old Money" vintage Baroque elegance — refined and intimate, not playful.
- Ukrainian copy: warm, polished, natural phrasing (e.g., subtitle "Світ вашої естетики", button "ПІДТВЕРДИТИ ЗАПИС").

## Visual design & UX direction

- Palette: bg #141414 charcoal black; burgundy/crimson accents #6E1423/#800020 for nav pills, active states, CTAs; champagne gold #C5A880/#D4AF37 for borders, ornaments, headings.
- Cards: dark glassmorphism with thin gold borders.
- Type: ornate serif/script (Playfair Display / Cormorant Garamond style) for "Bloom" and section headings; Montserrat or Manrope sans-serif for body, prices, controls.
- Signature elements: golden ornamental flourishes above/below hero title; thin gold divider line above footer; arch- or circle-framed master portraits.
- Masters carousel: center-focused cover-flow — active card larger/sharp, neighbors peek at smaller scale; circular left/right arrows + touch/swipe.
- Fixed bottom booking bar (total "Всього: … ₴", selected count, burgundy confirm button) with floating circular Telegram/Phone quick-contact icons above its right side.
- Footer needs ~100px bottom padding so the fixed bar never covers contacts (м. Дніпро, просп. Слобожанський, 42; 09:00–20:00 щодня).
- Nav: sticky rounded burgundy pill bar, smooth scroll to sections with active-state highlighting.

## Decisions, constraints & rationale

- Built with lucide-react icons, Tailwind, `@/` path alias per global instructions; no extra UI packages.
- Database skill used for booking persistence (Supabase).
- Confirmed build passes typecheck; unused imports cleaned up.
- Social/contact links (Instagram, Telegram, phone) are clickable; phone is tel:.

## Open questions & assumptions

- Portrait photos sourced externally (stock-style); no real staff photos yet.
- Payment is UI-only choice in modal — no real payment gateway integrated.
- Time slots (10:30, 12:00, 14:30) and reviews are hardcoded sample data; real availability not wired to DB.
- Single master's slots shown on selection; whether slot availability should be per-date/per-master in DB is unresolved.