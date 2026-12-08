import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/contact';
import { OptimizedImage } from './OptimizedImage';

export function ContactSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-5 rounded-2xl bg-white border border-[#123F46]/10 p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold text-[#167C80] mb-1.5">
              Northeast Calgary Clinic
            </p>
            <h3 className="font-display text-2xl font-bold text-[#123F46]">
              Location &amp; Hours
            </h3>
          </div>

          <div className="space-y-4 text-sm text-[#263238]/85">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#167C80] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#123F46]">Clinic Address</p>
                <p className="mt-0.5">{CLINIC_INFO.address.unit}</p>
                <p>
                  {CLINIC_INFO.address.city}, {CLINIC_INFO.address.province}{' '}
                  {CLINIC_INFO.address.postalCode}, {CLINIC_INFO.address.country}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#167C80] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#123F46]">Phone</p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-0.5 inline-block text-base font-semibold text-[#167C80] hover:text-[#123F46] tabular-nums"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#167C80] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#123F46]">Email</p>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="mt-0.5 inline-block text-[#167C80] hover:text-[#123F46] break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#167C80] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="w-full">
                <p className="font-semibold text-[#123F46]">Listed Clinic Hours</p>
                <div className="mt-1 space-y-1">
                  {CLINIC_INFO.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4">
                      <span>{row.days}</span>
                      <span className="font-medium text-[#123F46] tabular-nums">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#123F46]/10 bg-[#F2F5F5] grid grid-cols-12 items-center">
            <div className="col-span-5 aspect-[4/3] h-full">
              <OptimizedImage
                src="/images/gallery/p5.jpg"
                webpSrc="/images/gallery/p5.webp"
                alt="Cityscape Sewa Clinic storefront near Calgary Transit Route 100 bus stop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-7 p-3.5 text-xs text-[#263238]/80 leading-relaxed">
              <p className="font-semibold text-[#123F46]">Cityscape Plaza Access</p>
              <p className="mt-0.5">
                Ground-floor entry beside plaza parking and Calgary Transit Bus Stop 100.
              </p>
            </div>
          </div>

          <div className="pt-1 text-xs text-[#263238]/70 leading-relaxed">
            {CLINIC_INFO.verificationNote}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <a
            href={CLINIC_INFO.googleMapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#167C80] text-white text-sm font-semibold hover:bg-[#123F46] transition-colors whitespace-nowrap"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Get Directions</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#E8F4F1] text-[#123F46] text-sm font-semibold hover:bg-[#167C80]/15 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Call Clinic</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[#123F46]/10 bg-[#F2F5F5] min-h-[380px] lg:min-h-[500px]">
        <iframe
          title="Google Maps location for Cityscape Sewa Physiotherapy, Massage & Chiropractor Clinic"
          src={CLINIC_INFO.googleMapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full min-h-[380px] lg:min-h-[500px] border-0"
          allowFullScreen
        />
      </div>
    </div>
  );
}
