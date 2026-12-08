import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { AppointmentForm } from '../components/AppointmentForm';
import { FAQAccordion } from '../components/FAQAccordion';
import { OptimizedImage } from '../components/OptimizedImage';
import { PageSEO } from '../components/PageSEO';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES } from '../data/services';
import { TEAM_MEMBERS } from '../data/team';

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = CLINIC_SERVICES.find((s) => s.slug === slug);
  const [preferredNotes, setPreferredNotes] = useState('');

  useEffect(() => {
    setPreferredNotes('');
  }, [slug]);

  if (!service) {
    return (
      <section className="py-20 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h1 className="font-display text-3xl font-bold text-[#123F46]">Service Not Found</h1>
          <p className="text-[#263238]/80">
            The service page you requested could not be found. View all clinic services below.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#167C80] text-white text-sm font-semibold"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    );
  }

  const relatedServices = CLINIC_SERVICES.filter((s) => s.slug !== service.slug);
  const departmentTeam = TEAM_MEMBERS.filter(
    (member) => member.department === service.departmentValue
  );

  const scrollToForm = (practitionerName?: string) => {
    if (practitionerName) {
      setPreferredNotes(`Preferred practitioner: ${practitionerName}`);
    }
    const el = document.getElementById('appointment-request');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageSEO
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={service.path}
        faqItems={service.faqs}
      />

      {/* Hero Section */}
      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#167C80] hover:text-[#123F46] mb-6"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Clinic Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80]">
                Cityscape Sewa Clinic &middot; Northeast Calgary
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#263238]/85 leading-relaxed">
                {service.summary}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToForm()}
                  className="px-6 py-3.5 rounded-lg bg-[#167C80] text-white text-sm font-semibold hover:bg-[#123F46] transition-colors cursor-pointer"
                >
                  Request {service.shortTitle} Appointment
                </button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white text-[#123F46] border border-[#123F46]/15 text-sm font-semibold hover:bg-[#FAFCFB] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#167C80]" aria-hidden="true" />
                  <span>{CLINIC_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] bg-white shadow-sm">
                <OptimizedImage
                  src={service.imageJpg}
                  webpSrc={service.imageWebp}
                  alt={service.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Benefits */}
      <section className="py-14 sm:py-20 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
              Service Overview
            </h2>
            {service.overview.map((paragraph) => (
              <p
                key={paragraph.slice(0, 30)}
                className="text-base text-[#263238]/85 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#123F46]/10 p-7 sm:p-8 space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#123F46]">
              {service.benefitsHeading}
            </h2>
            <ul className="space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-[#263238]/85">
                  <CheckCircle2
                    className="w-5 h-5 text-[#167C80] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What to Expect + Clinic Room Photograph */}
      <section className="py-14 sm:py-20 bg-[#F2F5F5] border-y border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
                Your Visit &amp; Clinic Space
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
                What to Expect During Your Appointment
              </h2>
              <p className="mt-3 text-base text-[#263238]/80 leading-relaxed">
                Every session takes place in our clean, modern Cityscape facility—designed for calm, unhurried care.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[16/10] bg-white">
              <OptimizedImage
                src={service.roomImageJpg}
                webpSrc={service.roomImageWebp}
                alt={service.roomImageAlt}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.whatToExpect.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white border border-[#123F46]/10 p-6 sm:p-7 space-y-3"
              >
                <p className="font-display text-sm font-bold text-[#167C80] tabular-nums">
                  {item.step}.
                </p>
                <h3 className="font-display text-lg font-bold text-[#123F46]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#263238]/80 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Department Team */}
      {departmentTeam.length > 0 && (
        <section className="py-14 sm:py-18 bg-[#FAFCFB]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-1">
                  Published Department Directory
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
                  Practitioners Listed in {service.shortTitle}
                </h2>
                <p className="text-sm text-[#263238]/75 mt-1">
                  Please call {CLINIC_INFO.phone} to confirm current practitioner availability.
                </p>
              </div>
              <Link
                to="/team"
                className="text-sm font-semibold text-[#167C80] hover:text-[#123F46] whitespace-nowrap"
              >
                View Full Team Directory
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {departmentTeam.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl bg-white border border-[#123F46]/10 p-5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#E8F4F1] shrink-0">
                      {member.imageJpg ? (
                        <OptimizedImage
                          src={member.imageJpg}
                          webpSrc={member.imageWebp}
                          alt={member.imageAlt || member.name}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-display font-bold text-[#167C80]">
                          {member.name.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[#123F46] truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-[#167C80] truncate">
                        {member.designation}
                        {member.credentials ? ` · ${member.credentials}` : ''}
                      </p>
                      {member.experienceSummary && (
                        <p className="text-xs text-[#263238]/70 mt-1 truncate">
                          {member.experienceSummary}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => scrollToForm(member.name)}
                    className="px-3 py-2 rounded-lg bg-[#E8F4F1] text-[#123F46] text-xs font-semibold hover:bg-[#167C80] hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    Request
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="py-14 sm:py-20 bg-[#F2F5F5] border-t border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
              Common Questions About {service.shortTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#263238]/80 leading-relaxed">
              Have a question specific to your injury or schedule? Give our Northeast Calgary clinic a call at{' '}
              <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#167C80] underline">
                {CLINIC_INFO.phone}
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-7">
            <FAQAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Appointment Booking CTA */}
      <section
        id="appointment-request"
        className="py-14 sm:py-20 bg-[#FAFCFB] border-t border-[#123F46]/8 scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4 lg:pt-4">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80]">
              Book Your {service.shortTitle} Visit
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#123F46]">
              Ready to Take the First Step Towards Better Health?
            </h2>
            <p className="text-base text-[#263238]/85 leading-relaxed">
              Let our team help you get started with a personalized approach to your health and recovery.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AppointmentForm
              defaultDepartment={service.departmentValue}
              defaultNotes={preferredNotes}
            />
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-14 bg-[#E8F4F1] border-t border-[#123F46]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#123F46] mb-6">
            Explore Related Clinic Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                to={rel.path}
                className="rounded-xl bg-white border border-[#123F46]/10 p-5 hover:border-[#167C80] transition-colors flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-[#123F46]">
                    {rel.shortTitle}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#263238]/75 line-clamp-2">
                    {rel.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#167C80]">
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
