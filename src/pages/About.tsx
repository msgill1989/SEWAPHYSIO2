import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake, MapPin } from 'lucide-react';
import { OptimizedImage } from '../components/OptimizedImage';
import { PageSEO } from '../components/PageSEO';
import { useBooking } from '../context/BookingContext';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES } from '../data/services';

export function About() {
  const { openBooking } = useBooking();

  return (
    <>
      <PageSEO
        title="About Us | Cityscape Sewa Physiotherapy, Massage & Chiropractor"
        description="Learn about Cityscape Sewa Physiotherapy, Massage & Chiropractor Clinic in Northeast Calgary—our patient-centered philosophy, facilities, and communities served."
        canonicalPath="/about"
      />

      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-3">
              About Cityscape Sewa Clinic
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Your Partner in Better Health and Recovery
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#263238]/85 leading-relaxed">
              {CLINIC_INFO.sewaMeaning}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
                Patient-Focused Care in Northeast Calgary
              </h2>
              <p className="text-base text-[#263238]/85 leading-relaxed">
                Located at {CLINIC_INFO.address.unit} in Calgary, Cityscape Sewa Physiotherapy, Massage &amp; Chiropractor Clinic brings together Physiotherapy, Chiropractic Care, Acupuncture, Registered Dietitian Services, and Massage Therapy under one roof.
              </p>
              <p className="text-base text-[#263238]/85 leading-relaxed">
                Our practitioners focus on thorough, unhurried assessments that aim to address the root cause of pain or movement limitation while helping patients feel welcomed, heard, and informed at every step.
              </p>
              <p className="text-base text-[#263238]/85 leading-relaxed">
                We welcome patients recovering from motor vehicle accidents, work-related injuries through WCB, sports injuries, pelvic floor concerns, and neurological or vestibular conditions, alongside regular private and extended health care clients.
              </p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] bg-[#F2F5F5]">
                <OptimizedImage
                  src="/images/clinic/about2.jpg"
                  webpSrc="/images/clinic/about2.webp"
                  alt="SEWA stone wall and clinic reception area"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] bg-[#F2F5F5]">
                <OptimizedImage
                  src="/images/clinic/about1.jpg"
                  webpSrc="/images/clinic/about1.webp"
                  alt="Cityscape Sewa Clinic storefront exterior in Northeast Calgary"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-2 rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[16/9] bg-[#F2F5F5]">
                <OptimizedImage
                  src="/images/gallery/p7.jpg"
                  webpSrc="/images/gallery/p7.webp"
                  alt="Open physiotherapy and rehabilitation floor at Cityscape Sewa Clinic"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-[#F2F5F5] border-y border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="rounded-2xl bg-white border border-[#123F46]/10 p-7 sm:p-8 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#E8F4F1] text-[#167C80] flex items-center justify-center">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#123F46]">
              Communities We Serve
            </h2>
            <p className="text-sm sm:text-base text-[#263238]/85 leading-relaxed">
              Situated in Cityscape Plaza with easy parking and Calgary Transit Route 100 access, our clinic proudly serves patients across Northeast Calgary:
            </p>
            <ul className="grid grid-cols-2 gap-2.5 pt-2 text-sm text-[#123F46] font-medium">
              {CLINIC_INFO.communitiesServed.map((community) => (
                <li key={community} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#167C80] shrink-0" aria-hidden="true" />
                  <span>{community}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white border border-[#123F46]/10 p-7 sm:p-8 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#E8F4F1] text-[#167C80] flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#123F46]">
              Five Disciplines Under One Roof
            </h2>
            <p className="text-sm sm:text-base text-[#263238]/85 leading-relaxed">
              Having multiple rehabilitation and wellness disciplines in one clinic allows your care to stay coordinated and convenient:
            </p>
            <ul className="space-y-2.5 pt-2 text-sm">
              {CLINIC_SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    to={svc.path}
                    className="inline-flex items-center gap-2 font-semibold text-[#167C80] hover:text-[#123F46] transition-colors"
                  >
                    <span>{svc.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-18 bg-[#165242] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to Take the First Step Towards Better Health?
            </h2>
            <p className="mt-2 text-white/80 text-sm sm:text-base max-w-2xl">
              Request an appointment online or call {CLINIC_INFO.phone} to speak with our clinic coordinator.
            </p>
          </div>
          <button
            type="button"
            onClick={() => openBooking()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#F3C63F] text-[#123F46] text-sm font-bold hover:bg-[#FAD45B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Request an Appointment</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
}
