import { ArrowRight } from 'lucide-react';
import { Gallery } from '../components/Gallery';
import { PageSEO } from '../components/PageSEO';
import { useBooking } from '../context/BookingContext';

export function GalleryPage() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageSEO
        title="Clinic Gallery | Cityscape Sewa Physiotherapy NE Calgary"
        description="View photos of our physiotherapy rehabilitation gym, private treatment suites, reception, and Cityscape Northeast Calgary storefront."
        canonicalPath="/gallery"
      />

      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-3">
              Inside Our Clinic
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Clinic Facilities &amp; Treatment Spaces
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#263238]/85 leading-relaxed">
              Browse photographs of our rehabilitation gym, private chiropractic and massage rooms, and Cityscape plaza storefront. Click any image to expand.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Gallery showFilters />

          <div className="rounded-2xl bg-[#F2F5F5] border border-[#123F46]/10 p-7 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#123F46]">
                Visit Us in Cityscape Plaza
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#263238]/80">
                Ground-floor access at #108, 3880 104 Avenue NE with convenient parking and Calgary Transit Route 100 nearby.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#167C80] text-white text-sm font-semibold hover:bg-[#123F46] transition-colors whitespace-nowrap cursor-pointer"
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
