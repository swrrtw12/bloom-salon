import { useCallback, useEffect, useRef, useState } from 'react';
import type { Page, Master, Service } from '@/data';
import { MASTERS } from '@/data';
import { TopNav } from '@/components/TopNav';
import { Hero } from '@/components/Hero';
import { ServicesSection } from '@/components/ServicesSection';
import { MastersSection } from '@/components/MastersSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { Footer } from '@/components/Footer';
import { BookingBar } from '@/components/BookingBar';

function App() {
  const [page, setPage] = useState<Page>('services');
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [master, setMaster] = useState<Master | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [bookingOpen, setBookingOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const scrollRestore = useRef<Page>('services');

  const selectMaster = (m: Master, slot?: string) => {
    if (master?.id === m.id && slot) {
      setTime(slot);
      return;
    }
    setMaster((prev) => {
      if (prev?.id === m.id) {
        setTime(null);
        return null;
      }
      setTime(slot ?? null);
      return m;
    });
  };

  const toggleService = (service: Service) => {
    setSelectedServices((prev) =>
      prev.some((s) => s.id === service.id)
        ? prev.filter((s) => s.id !== service.id)
        : [...prev, service],
    );
  };

  const navigate = useCallback((next: Page) => {
    scrollRestore.current = next;
    setPage(next);
  }, []);

  useEffect(() => {
    const id = scrollRestore.current;
    const el = document.getElementById(`view-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [page]);

  const prev = () => setActiveIndex((i) => (i - 1 + MASTERS.length) % MASTERS.length);
  const next = () => setActiveIndex((i) => (i + 1) % MASTERS.length);

  return (
    <div className="relative min-h-screen pb-28">
      <TopNav page={page} onNavigate={navigate} />

      <main>
        <Hero />

        <div id="view-services" className="scroll-mt-24">
          <ServicesSection selected={selectedServices} onToggle={toggleService} />
        </div>

        <div id="view-masters" className="scroll-mt-24">
          <MastersSection
            activeIndex={activeIndex}
            selectedMaster={master}
            onSelect={selectMaster}
            onPrev={prev}
            onNext={next}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(dx) > 48) (dx < 0 ? next : prev)();
              touchStartX.current = null;
            }}
          />
        </div>

        <div id="view-reviews" className="scroll-mt-24">
          <ReviewsSection />
        </div>

        <Footer />
      </main>

      <BookingBar
        services={selectedServices}
        master={master}
        time={time}
        open={bookingOpen}
        onOpen={() => setBookingOpen(true)}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
