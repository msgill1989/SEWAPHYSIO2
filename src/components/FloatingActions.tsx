import { useEffect, useState } from 'react';
import { ArrowUp, Calendar, Phone } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { CLINIC_INFO } from '../data/contact';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Mobile compact floating actions (well under 15% mobile sticky height) */}
      <div className="sm:hidden fixed bottom-4 right-4 z-30 flex items-center gap-2">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-10 h-10 rounded-full bg-white text-[#123F46] border border-[#123F46]/15 shadow-md flex items-center justify-center cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
        <a
          href={CLINIC_INFO.phoneHref}
          aria-label={`Call clinic at ${CLINIC_INFO.phone}`}
          className="w-10 h-10 rounded-full bg-white text-[#167C80] border border-[#123F46]/15 shadow-md flex items-center justify-center"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => openBooking()}
          className="h-10 px-4 rounded-full bg-[#F3C63F] text-[#123F46] text-xs font-bold shadow-lg flex items-center gap-1.5 hover:bg-[#FAD45B] transition-colors cursor-pointer"
        >
          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Book Visit</span>
        </button>
      </div>

      {/* Desktop / tablet back-to-top button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="hidden sm:flex fixed bottom-6 right-6 z-30 w-11 h-11 rounded-full bg-white text-[#123F46] border border-[#123F46]/15 shadow-md hover:bg-[#E8F4F1] transition-colors items-center justify-center cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
