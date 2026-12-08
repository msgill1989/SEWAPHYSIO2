import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  HeartHandshake,
  MapPin,
} from 'lucide-react';
import { motion } from 'motion/react';
import { AppointmentForm } from '../components/AppointmentForm';
import { ContactSection } from '../components/ContactSection';
import { Gallery } from '../components/Gallery';
import { Hero } from '../components/Hero';
import { OptimizedImage } from '../components/OptimizedImage';
import { PageSEO } from '../components/PageSEO';
import { ServiceCard } from '../components/ServiceCard';
import { TeamCard } from '../components/TeamCard';
import { TestimonialCarousel } from '../components/TestimonialCarousel';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES, CONDITIONS_AND_NEEDS } from '../data/services';
import { TEAM_MEMBERS, type TeamMember } from '../data/team';

const TRUST_INDICATORS = [
  {
    icon: HeartHandshake,
    title: 'Patient-focused care',
    detail: 'Guided by SEWA—service from the heart.',
  },
  {
    icon: CheckCircle2,
    title: 'Personalized treatment plans',
    detail: 'Assessments tailored to your daily movement goals.',
  },
  {
    icon: Building2,
    title: 'Multidisciplinary healthcare',
    detail: 'Physio, chiropractic, acupuncture, dietitian & massage.',
  },
  {
    icon: MapPin,
    title: 'Northeast Calgary location',
    detail: 'Ground-floor Cityscape Plaza near Route 100.',
  },
];

const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Personalized treatment approach',
    description:
      'Every visit begins with listening closely to your symptoms and daily goals so your rehabilitation plan fits your life.',
  },
  {
    number: '02',
    title: 'Friendly and welcoming environment',
    description:
      'A calm, respectful clinic space built to welcome Northeast Calgary’s diverse families and individuals.',
  },
  {
    number: '03',
    title: 'Multiple healthcare services under one roof',
    description:
      'Physiotherapy, chiropractic care, acupuncture, registered dietitian counselling, and massage therapy in one convenient plaza.',
  },
  {
    number: '04',
    title: 'Focus on recovery, mobility and overall well-being',
    description:
      'Combining hands-on manual therapy, exercise guidance, and preventative education to support lasting mobility.',
  },
  {
    number: '05',
    title: 'Convenient Northeast Calgary location',
    description:
      'Located at #108, 3880 104 Avenue NE with evening and weekend hours to serve Cityscape and nearby communities.',
  },
];

const TEAM_FILTERS: ('Featured' | TeamMember['department'])[] = [
  'Featured',
  'Physiotherapy',
  'Chiropractic',
  'Acupuncture',
  'Dietitian',
  'Massage Therapy',
];

export function Home() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('Physiotherapy');
  const [selectedNotes, setSelectedNotes] = useState<string>('');
  const [teamFilter, setTeamFilter] = useState<'Featured' | TeamMember['department']>('Featured');

  const scrollToAppointment = (department?: string, notes?: string) => {
    if (department) {
      setSelectedDepartment(department);
    }
    if (notes !== undefined) {
      setSelectedNotes(notes);
    }
    const el = document.getElementById('appointment-request');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const featuredIds = new Set(['bijish', 'samuel-lim', 'chun-lan-song', 'brinda-rao']);
  const visibleTeam =
    teamFilter === 'Featured'
      ? TEAM_MEMBERS.filter((m) => featuredIds.has(m.id))
      : TEAM_MEMBERS.filter((m) => m.department === teamFilter);

  return (
    <>
      <PageSEO
        title="Cityscape Sewa Physiotherapy | NE Calgary Rehab & Wellness"
        description="Physiotherapy, chiropractic, massage therapy, acupuncture, and dietitian care in Cityscape, NE Calgary. Serving Skyview Ranch, Redstone, Savanna, and Saddleridge."
        canonicalPath="/"
      />

      {/* Section A: Hero */}
      <Hero onBookClick={() => scrollToAppointment('Physiotherapy', '')} />

      {/* Section B: Overlapping About Us Editorial Card (mirrors reference composition) */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
                <div className="col-span-12 sm:col-span-8 rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] bg-[#F2F5F5] shadow-sm">
                  <OptimizedImage
                    src="/images/gallery/p7.jpg"
                    webpSrc="/images/gallery/p7.webp"
                    alt="Spacious physiotherapy rehabilitation floor inside Cityscape Sewa Clinic"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3.5 sm:gap-4">
                  <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] sm:aspect-auto bg-[#F2F5F5] shadow-xs">
                    <OptimizedImage
                      src="/images/clinic/about2.jpg"
                      webpSrc="/images/clinic/about2.webp"
                      alt="SEWA stone wall and clinic reception desk in Northeast Calgary"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] sm:aspect-auto bg-[#F2F5F5] shadow-xs">
                    <OptimizedImage
                      src="/images/clinic/about1.jpg"
                      webpSrc="/images/clinic/about1.webp"
                      alt="Cityscape Sewa Physiotherapy, Massage and Chiropractor Clinic exterior storefront"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 lg:-ml-16 relative z-10"
            >
              <div className="rounded-2xl bg-white border border-[#123F46]/10 shadow-xl p-7 sm:p-10 space-y-5">
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#167C80]">
                  <HeartHandshake className="w-4 h-4 text-[#167C80]" aria-hidden="true" />
                  <span>About Us &middot; Service from the Heart</span>
                </p>
                <h2
                  className="font-display text-2xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Your Partner in Better Health and Recovery
                </h2>
                <p className="text-sm sm:text-base text-[#263238]/85 leading-relaxed">
                  {CLINIC_INFO.sewaMeaning} At Cityscape Sewa Physiotherapy, Massage &amp; Chiropractor Clinic, our focus is providing attentive, conservative rehabilitation and wellness care so you can move comfortably and enjoy everyday life.
                </p>
                <p className="text-sm sm:text-base text-[#263238]/85 leading-relaxed">
                  Conveniently located in Cityscape in Northeast Calgary, we welcome patients from{' '}
                  <span className="font-medium text-[#123F46]">
                    {CLINIC_INFO.communitiesServed.join(', ')}
                  </span>
                  , and surrounding Calgary neighbourhoods.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#165242] text-white text-sm font-semibold hover:bg-[#123F46] transition-colors"
                  >
                    <span>Learn More About Us</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => scrollToAppointment('Physiotherapy', '')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F3C63F] text-[#123F46] text-sm font-bold hover:bg-[#FAD45B] transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    <span>Book an Appointment</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section C: Quick Trust Indicators */}
      <section aria-label="Clinic Care Pillars" className="bg-[#E8F4F1] border-y border-[#123F46]/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#123F46]/12">
            {TRUST_INDICATORS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex items-start gap-3 ${idx > 0 ? 'lg:pl-6' : ''} ${
                    idx < TRUST_INDICATORS.length - 1 ? 'lg:pr-6' : ''
                  }`}
                >
                  <div className="w-9 h-9 rounded-lg bg-white text-[#165242] flex items-center justify-center shrink-0 border border-[#123F46]/10">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-sm font-bold text-[#123F46]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#263238]/75 mt-0.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section D: Our Services (Asymmetric 2 + 3 Bento Grid — Zero Orphan Slot) */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#F2F5F5] border-y border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
                Multidisciplinary Care
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Comprehensive Treatments &amp; Services
              </h2>
              <p className="mt-3 text-base text-[#263238]/80 leading-relaxed">
                Five coordinated healthcare departments working together under one roof in Northeast Calgary.
              </p>
            </div>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:text-[#167C80] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All Service Details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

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
                    onBookService={(dept) => scrollToAppointment(dept, '')}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section E: Why Choose Us? (Editorial Split with Clinic Gym Photo + Numbered Commitments) */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
                  Why Patients Choose Cityscape Sewa
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Thoughtful Care Built Around Your Comfort
                </h2>
                <p className="mt-3 text-base text-[#263238]/80 leading-relaxed">
                  From unhurried one-on-one assessments to guided active rehabilitation, every detail of our Cityscape clinic is organized around practical patient progress.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] bg-[#F2F5F5]">
                  <OptimizedImage
                    src="/images/gallery/p6.jpg"
                    webpSrc="/images/gallery/p6.webp"
                    alt="Active rehabilitation gym with treadmill, stationary bike, and balance equipment"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden border border-[#123F46]/10 aspect-[4/3] bg-[#F2F5F5]">
                  <OptimizedImage
                    src="/images/gallery/p1.jpg"
                    webpSrc="/images/gallery/p1.webp"
                    alt="Quiet private massage and relaxation treatment suite"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => scrollToAppointment('Physiotherapy', '')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#167C80] text-white text-sm font-semibold hover:bg-[#123F46] transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Request an Appointment</span>
              </button>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#123F46]/12 border-y border-[#123F46]/12">
              {WHY_CHOOSE_POINTS.map((point) => (
                <div key={point.number} className="py-6 sm:py-7 flex items-start gap-5">
                  <span className="font-display text-sm font-bold text-[#167C80] tabular-nums pt-1 shrink-0">
                    {point.number}.
                  </span>
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#123F46]">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base text-[#263238]/80 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section F: Conditions and Patient Needs */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#165242] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm font-semibold text-[#F3C63F] mb-2">
              Conditions &amp; Patient Needs
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Rehabilitation Support for Every Stage of Recovery
            </h2>
            <p className="mt-3 text-base text-white/80 leading-relaxed">
              From sudden collisions and workplace strains to sports injuries, joint pain, and balance concerns, our team helps guide safe, steady progress.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONDITIONS_AND_NEEDS.map((condition) => (
              <div
                key={condition.id}
                className="rounded-2xl bg-white/8 border border-white/12 p-6 sm:p-7 flex flex-col justify-between transition-colors hover:bg-white/11"
              >
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {condition.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-white/80 leading-relaxed">
                    {condition.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/12 flex items-center justify-between gap-3">
                  <Link
                    to={condition.servicePath}
                    className="text-xs font-semibold text-[#F3C63F] hover:text-white transition-colors"
                  >
                    Explore {condition.recommendedDepartment}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      scrollToAppointment(
                        condition.recommendedDepartment,
                        `Inquiry regarding: ${condition.title}`
                      )
                    }
                    className="px-3.5 py-2 rounded-lg bg-[#F3C63F] text-[#123F46] text-xs font-bold hover:bg-[#FAD45B] transition-colors cursor-pointer"
                  >
                    Request Visit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section G: Meet Our Team (Interactive Department Tabs + Featured View) */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
                Practitioner Directory
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Meet Our Multidisciplinary Team
              </h2>
              <p className="mt-3 text-base text-[#263238]/80 leading-relaxed">
                Browse clinicians across departments. Practitioner schedules are subject to change—call {CLINIC_INFO.phone} to confirm current availability.
              </p>
            </div>

            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#E8F4F1] text-[#123F46] text-sm font-semibold hover:bg-[#167C80] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Directory ({TEAM_MEMBERS.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            className="mb-8 inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F2F5F5] border border-[#123F46]/10"
            role="group"
            aria-label="Filter featured practitioners by department"
          >
            {TEAM_FILTERS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setTeamFilter(dept)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  teamFilter === dept
                    ? 'bg-white text-[#123F46] shadow-xs font-semibold'
                    : 'text-[#263238]/75 hover:text-[#123F46]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleTeam.map((member) => (
              <TeamCard
                key={member.id}
                member={member}
                onBookDepartment={(dept, name) =>
                  scrollToAppointment(dept, `Preferred practitioner: ${name}`)
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section H: Patient Testimonials */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#E8F4F1] border-y border-[#123F46]/8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
                Patient Experiences
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                What Our Patients Share
              </h2>
            </div>

            <Link
              to="/reviews"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:text-[#167C80] transition-colors whitespace-nowrap"
            >
              <span>Read All Patient Reviews</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <TestimonialCarousel />
        </div>
      </section>

      {/* Section I: Clinic Gallery */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
                Inside the Clinic
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Explore Our Cityscape Facility
              </h2>
              <p className="mt-3 text-base text-[#263238]/80 leading-relaxed">
                Clean private treatment suites, an open physiotherapy rehabilitation floor, and convenient ground-floor access in Northeast Calgary.
              </p>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:text-[#167C80] transition-colors whitespace-nowrap"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <Gallery limit={6} showFilters={false} />
        </div>
      </section>

      {/* Section J: Appointment Booking CTA & Interactive Request Form */}
      <section
        id="appointment-request"
        className="py-16 sm:py-22 lg:py-26 bg-[#F2F5F5] border-y border-[#123F46]/8 scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5 lg:pt-4">
              <p className="text-xs sm:text-sm font-semibold text-[#167C80]">
                Book Your Visit
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Ready to Take the First Step Towards Better Health?
              </h2>
              <p className="text-base text-[#263238]/85 leading-relaxed">
                Let our team help you get started with a personalized approach to your health and recovery.
              </p>
              <div className="rounded-2xl bg-white border border-[#123F46]/10 p-6 space-y-3 text-sm text-[#263238]/85">
                <p className="font-display font-bold text-[#123F46]">
                  Prefer to book by phone?
                </p>
                <p>
                  Call our reception desk directly during clinic hours and we will help find a convenient appointment time.
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#167C80] hover:text-[#123F46] tabular-nums"
                >
                  <span>Call {CLINIC_INFO.phone}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm
                defaultDepartment={selectedDepartment}
                defaultNotes={selectedNotes}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section K: Location & Contact */}
      <section className="py-16 sm:py-22 lg:py-26 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80] mb-2">
              Visit Cityscape Sewa Clinic
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Find Us in Northeast Calgary
            </h2>
            <p className="mt-3 text-base text-[#263238]/80 leading-relaxed">
              Serving {CLINIC_INFO.communitiesServed.join(', ')}, and surrounding Northeast Calgary neighbourhoods.
            </p>
          </div>

          <ContactSection />
        </div>
      </section>
    </>
  );
}
