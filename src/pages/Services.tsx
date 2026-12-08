import { Link } from 'react-router-dom';
import { PageSEO } from '../components/PageSEO';
import { ServiceCard } from '../components/ServiceCard';
import { useBooking } from '../context/BookingContext';
import { CLINIC_SERVICES, CONDITIONS_AND_NEEDS } from '../data/services';

export function Services() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageSEO
        title="Services & Treatments | Cityscape Sewa Physiotherapy NE Calgary"
        description="Explore Physiotherapy, Chiropractic Care, Acupuncture, Registered Dietitian counselling, and Massage Therapy at Cityscape Sewa Clinic in Northeast Calgary."
        canonicalPath="/services"
      />

      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-3">
              Multidisciplinary Healthcare in Northeast Calgary
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Our Clinic Services &amp; Departments
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#263238]/85 leading-relaxed">
              Select a department below to learn about treatment approaches, common conditions supported, and what to expect during your appointment.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
            {CLINIC_SERVICES.map((service, idx) => {
              const isFeatured = idx < 2;
              return (
                <div
                  key={service.slug}
                  className={isFeatured ? 'lg:col-span-3 flex' : 'lg:col-span-2 flex'}
                >
                  <ServiceCard
                    service={service}
                    index={idx}
                    variant={isFeatured ? 'featured' : 'standard'}
                    onBookService={(dept) => openBooking({ department: dept, notes: '' })}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F2F5F5] border-t border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
              Conditions &amp; Patient Needs
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
              Support Tailored to Your Recovery Goals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONDITIONS_AND_NEEDS.map((condition) => (
              <div
                key={condition.id}
                className="rounded-2xl bg-white border border-[#123F46]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-[#123F46]">
                    {condition.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#263238]/80 leading-relaxed">
                    {condition.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#123F46]/8 flex items-center justify-between gap-3">
                  <Link
                    to={condition.servicePath}
                    className="text-xs font-semibold text-[#167C80] hover:text-[#123F46]"
                  >
                    View {condition.recommendedDepartment}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openBooking({
                        department: condition.recommendedDepartment,
                        notes: `Inquiry regarding: ${condition.title}`,
                      })
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#E8F4F1] text-[#123F46] text-xs font-semibold hover:bg-[#167C80] hover:text-white transition-colors cursor-pointer"
                  >
                    Request Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
