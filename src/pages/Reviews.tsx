import { ArrowRight, Quote } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { useBooking } from '../context/BookingContext';
import { PATIENT_TESTIMONIALS } from '../data/testimonials';

export function Reviews() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageSEO
        title="Patient Reviews | Cityscape Sewa Physiotherapy NE Calgary"
        description="Read verified patient testimonials shared about care at Cityscape Sewa Physiotherapy, Massage & Chiropractor Clinic in Northeast Calgary."
        canonicalPath="/reviews"
      />

      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-3">
              Patient Testimonials
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Stories &amp; Feedback From Our Patients
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#263238]/85 leading-relaxed">
              Verified patient feedback preserved directly from our clinic records.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-[#F2F5F5] border-b border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialCarousel />
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46] mb-8">
            All Published Patient Reviews
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PATIENT_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl bg-white border border-[#123F46]/10 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-6 h-6 text-[#D6A86A] mb-3" aria-hidden="true" />
                  <p className="text-sm sm:text-base text-[#263238]/85 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 pt-4 border-t border-[#123F46]/8">
                  <div className="font-display text-base font-bold text-[#123F46]">
                    {item.author}
                  </div>
                  <div className="text-xs text-[#263238]/65 mt-0.5">
                    {item.contextLabel}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#165242] text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Ready to Schedule Your Visit?
              </h3>
              <p className="mt-1.5 text-sm sm:text-base text-white/80">
                Request an appointment online with our Northeast Calgary team.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F3C63F] text-[#123F46] text-sm font-bold hover:bg-[#FAD45B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request an Appointment</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
