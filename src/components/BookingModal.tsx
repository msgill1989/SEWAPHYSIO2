import { useEffect } from 'react';
import { Phone, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/contact';
import { useBooking } from '../context/BookingContext';
import { AppointmentForm } from './AppointmentForm';

export function BookingModal() {
  const { isOpen, department, notes, closeBooking } = useBooking();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={closeBooking}
      className="fixed inset-0 z-50 bg-[#123F46]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#123F46]/15 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        <div className="px-6 py-4 bg-[#E8F4F1] border-b border-[#123F46]/10 flex items-center justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-semibold text-[#167C80]">
              Cityscape Sewa Clinic &middot; NE Calgary
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-xl font-bold text-[#123F46]"
            >
              Request an Appointment
            </h2>
          </div>
          <button
            type="button"
            onClick={closeBooking}
            aria-label="Close appointment request window"
            className="w-10 h-10 rounded-lg text-[#123F46] hover:bg-white/80 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          <AppointmentForm
            defaultDepartment={department}
            defaultNotes={notes}
            compact
          />
        </div>

        <div className="px-6 py-3.5 bg-[#FAFCFB] border-t border-[#123F46]/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#263238]/75 shrink-0">
          <span>Mon–Fri 9 AM–8 PM &middot; Sat–Sun 10 AM–5 PM</span>
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-[#167C80] hover:text-[#123F46] tabular-nums"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Or call {CLINIC_INFO.phone}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
