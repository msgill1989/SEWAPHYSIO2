import { useSearchParams } from 'react-router-dom';
import { AppointmentForm } from '../components/AppointmentForm';
import { ContactSection } from '../components/ContactSection';
import { OptimizedImage } from '../components/OptimizedImage';
import { PageSEO } from '../components/PageSEO';
import { CLINIC_INFO } from '../data/contact';

export function Contact() {
  const [searchParams] = useSearchParams();
  const initialDept = searchParams.get('department') || 'Physiotherapy';

  return (
    <>
      <PageSEO
        title="Contact & Book Appointment | Cityscape Sewa Physiotherapy"
        description="Request an appointment or get directions to Cityscape Sewa Physiotherapy, Massage & Chiropractor Clinic at #108, 3880 104 Ave NE, Calgary."
        canonicalPath="/contact"
      />

      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-3">
              Appointments &amp; Directions
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Contact Cityscape Sewa Clinic
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#263238]/85 leading-relaxed">
              Submit an appointment request below or call{' '}
              <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#123F46] underline tabular-nums">
                {CLINIC_INFO.phone}
              </a>{' '}
              to speak with our reception team.
            </p>
          </div>
        </div>
      </section>

      <section
        id="appointment-request"
        className="py-14 sm:py-20 bg-[#FAFCFB] border-b border-[#123F46]/8 scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5 lg:pt-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
              Ready to Take the First Step Towards Better Health?
            </h2>
            <p className="text-base text-[#263238]/85 leading-relaxed">
              Let our team help you get started with a personalized approach to your health and recovery.
            </p>

            <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 bg-white">
              <div className="aspect-[16/9] bg-[#F2F5F5]">
                <OptimizedImage
                  src="/images/clinic/about1.jpg"
                  webpSrc="/images/clinic/about1.webp"
                  alt="Cityscape Sewa Physiotherapy, Massage and Chiropractor Clinic exterior storefront in Northeast Calgary"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 text-sm text-[#123F46] space-y-1.5">
                <p className="font-display font-bold">Serving Northeast Calgary</p>
                <p className="text-[#263238]/85 leading-relaxed">
                  {CLINIC_INFO.communitiesServed.join(', ')}, and nearby communities with ground-floor access at {CLINIC_INFO.address.unit}.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <AppointmentForm defaultDepartment={initialDept} />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F2F5F5]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection />
        </div>
      </section>
    </>
  );
}
