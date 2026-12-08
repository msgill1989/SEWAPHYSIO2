import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, HeartHandshake, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES } from '../data/services';
import { TEAM_MEMBERS } from '../data/team';
import { OptimizedImage } from './OptimizedImage';

interface HeroProps {
  onBookClick: () => void;
}

const FEATURED_CLINICIANS = [
  {
    id: 'bijish',
    name: 'Bijish Bhanu',
    jpg: '/images/team/bijish.jpg',
    webp: '/images/team/bijish.webp',
  },
  {
    id: 'samuel-lim',
    name: 'Dr. Samuel Lim',
    jpg: '/images/team/samuel-lim.jpg',
    webp: '/images/team/samuel-lim.webp',
  },
  {
    id: 'chun-lan-song',
    name: 'Chun Lan Song',
    jpg: '/images/team/chun-lan-song.jpg',
    webp: '/images/team/chun-lan-song.webp',
  },
  {
    id: 'brinda-rao',
    name: 'Brinda Rao',
    jpg: '/images/team/brinda-rao.jpg',
    webp: '/images/team/brinda-rao.webp',
  },
];

export function Hero({ onBookClick }: HeroProps) {
  return (
    <section
      className="relative bg-[#165242] text-white overflow-hidden"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='32' height='32' viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M15 11h2v4h4v2h-4v4h-2v-4h-4v-2h4v-4z' fill='%23ffffff' fill-opacity='0.045'/%3E%3C/svg%3E")`,
      }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative lg:min-h-[600px] xl:min-h-[630px] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-12 sm:py-16 lg:py-20">
          {/* Left Column: High-Contrast Headline, Mission Copy, Golden CTA & Clinic Direct Line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative z-20"
          >
            <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F3C63F] mb-4">
              <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Feel Better, Move Freely, Live Better</span>
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.06]"
              style={{ fontSize: 'clamp(2.4rem, 4.3vw, 3.85rem)', textWrap: 'balance' }}
            >
              Move Better.{' '}
              <span className="block sm:inline">Feel Better.</span>{' '}
              <span className="text-[#F3C63F] block">Live Better.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-lg">
              Personalized physiotherapy, rehabilitation and wellness care in Northeast Calgary to help you get back to doing what you love.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#F3C63F] text-[#123F46] text-sm sm:text-base font-bold hover:bg-[#FAD45B] transition-all duration-150 whitespace-nowrap cursor-pointer shadow-md"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book an Appointment</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 text-white text-sm sm:text-base font-semibold hover:bg-white/10 transition-colors duration-150 whitespace-nowrap"
              >
                <span>Explore Services</span>
              </Link>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-display text-2xl sm:text-3xl font-extrabold text-white hover:text-[#F3C63F] transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5 text-[#F3C63F]" aria-hidden="true" />
                <span>{CLINIC_INFO.phone}</span>
              </a>
              <span className="text-xs sm:text-sm text-white/75">
                / Open 7 Days &middot; Cityscape Plaza, NE Calgary
              </span>
            </div>
          </motion.div>

          {/* Mobile / Tablet Image & Clinic Highlight Card (clean non-overlapping flow below lg) */}
          <div className="lg:hidden space-y-4">
            <div className="rounded-tl-[110px] rounded-tr-2xl rounded-b-2xl overflow-hidden border border-white/15 aspect-[4/3] bg-[#123F46]">
              <OptimizedImage
                src="/images/services/physiotherapy.jpg"
                webpSrc="/images/services/physiotherapy.webp"
                alt="Hands-on physiotherapy shoulder and neck care inside Cityscape Sewa Clinic"
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="rounded-2xl bg-[#FAFCFB] text-[#123F46] p-5 flex items-center justify-between gap-4 shadow-md">
              <div>
                <span className="font-display text-2xl font-extrabold tabular-nums">
                  {CLINIC_SERVICES.length}
                </span>
                <p className="text-xs text-[#263238]/80 font-medium">
                  Specialized Treatments
                </p>
              </div>

              <Link
                to="/team"
                className="flex items-center -space-x-2.5 hover:opacity-90 transition-opacity"
                aria-label={`View all ${TEAM_MEMBERS.length} listed practitioners`}
              >
                {FEATURED_CLINICIANS.map((clinician) => (
                  <OptimizedImage
                    key={clinician.id}
                    src={clinician.jpg}
                    webpSrc={clinician.webp}
                    alt={clinician.name}
                    loading="eager"
                    className="w-10 h-10 rounded-full object-cover object-top border-2 border-white bg-[#E8F4F1]"
                  />
                ))}
                <span className="w-10 h-10 rounded-full bg-[#F3C63F] text-[#123F46] border-2 border-white flex items-center justify-center font-display text-xs font-extrabold tabular-nums">
                  {TEAM_MEMBERS.length}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Right-Side Sweeping Curved Arch Photograph & Bottom-Right White Sweep Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-[53%] pointer-events-none select-none"
      >
        {/* Curved Arch Photograph Frame */}
        <div
          className="absolute inset-0 overflow-hidden bg-[#123F46]"
          style={{
            borderTopLeftRadius: '340px',
            top: '56px',
          }}
        >
          <OptimizedImage
            src="/images/services/physiotherapy.jpg"
            webpSrc="/images/services/physiotherapy.webp"
            alt="Hands-on physiotherapy shoulder and neck care at Cityscape Sewa Clinic"
            loading="eager"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#165242]/30 via-transparent to-transparent" />
        </div>

        {/* Sweeping Bottom-Right White Arc + Thin Golden Seam */}
        <svg
          viewBox="0 0 720 260"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-full h-[215px] xl:h-[240px]"
        >
          <path
            d="M 110 260 C 260 220, 440 85, 720 42 L 720 260 Z"
            fill="#FAFCFB"
          />
          <path
            d="M 110 260 C 260 220, 440 85, 720 42"
            fill="none"
            stroke="#F3C63F"
            strokeWidth="2.2"
          />
        </svg>

        {/* Proof Metrics & Real Practitioner Cluster Inside the White Sweep */}
        <div className="absolute bottom-6 right-8 xl:bottom-7 xl:right-12 z-20 flex items-end gap-8 xl:gap-10 pointer-events-auto">
          <div className="text-center pb-1">
            <div className="font-display text-3xl xl:text-4xl font-extrabold text-[#123F46] tabular-nums leading-none">
              {CLINIC_SERVICES.length}
            </div>
            <p className="mt-1 text-xs font-medium text-[#263238]/80 whitespace-nowrap">
              Specialized Treatments
            </p>
          </div>

          <Link
            to="/team"
            className="group relative flex flex-col items-end"
            aria-label={`Meet our ${TEAM_MEMBERS.length} listed practitioners`}
          >
            <div className="flex items-end -space-x-3">
              <OptimizedImage
                src={FEATURED_CLINICIANS[0].jpg}
                webpSrc={FEATURED_CLINICIANS[0].webp}
                alt={FEATURED_CLINICIANS[0].name}
                loading="eager"
                className="w-11 h-11 rounded-full object-cover object-top border-2 border-white shadow-sm bg-[#E8F4F1] translate-y-2"
              />
              <OptimizedImage
                src={FEATURED_CLINICIANS[1].jpg}
                webpSrc={FEATURED_CLINICIANS[1].webp}
                alt={FEATURED_CLINICIANS[1].name}
                loading="eager"
                className="w-14 h-14 rounded-full object-cover object-top border-2 border-white shadow-md bg-[#E8F4F1] -translate-y-4"
              />
              <OptimizedImage
                src={FEATURED_CLINICIANS[2].jpg}
                webpSrc={FEATURED_CLINICIANS[2].webp}
                alt={FEATURED_CLINICIANS[2].name}
                loading="eager"
                className="w-12 h-12 rounded-full object-cover object-top border-2 border-white shadow-sm bg-[#E8F4F1]"
              />
              <OptimizedImage
                src={FEATURED_CLINICIANS[3].jpg}
                webpSrc={FEATURED_CLINICIANS[3].webp}
                alt={FEATURED_CLINICIANS[3].name}
                loading="eager"
                className="w-13 h-13 rounded-full object-cover object-top border-2 border-white shadow-md bg-[#E8F4F1] -translate-y-7"
              />
              <span className="w-12 h-12 rounded-full bg-[#F3C63F] text-[#123F46] border-2 border-white shadow-md flex flex-col items-center justify-center font-display text-sm font-extrabold tabular-nums group-hover:scale-105 transition-transform">
                {TEAM_MEMBERS.length}
              </span>
            </div>
            <span className="mt-1.5 text-[11px] font-semibold text-[#123F46] group-hover:text-[#167C80] transition-colors">
              Meet Our Clinicians &rarr;
            </span>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
