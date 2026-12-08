import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES } from '../data/services';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#165242] text-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Column 1: Clinic Brand */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/images/clinic/logo.png"
                alt="Cityscape Sewa Clinic Logo"
                className="w-10 h-10 rounded-full object-cover bg-white"
              />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                {CLINIC_INFO.brandShort}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/80">
              {CLINIC_INFO.name}. Serving Cityscape, Skyview Ranch, Redstone, Savanna, Saddleridge, Martindale, Taradale, and Northeast Calgary.
            </p>
            <div className="pt-1">
              <a
                href={CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#F3C63F] hover:text-white transition-colors"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
                <span>Follow on Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-white mb-4">
              Clinic Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors">
                  Patient Reviews
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Clinic Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact & Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-white mb-4">
              Treatments & Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {CLINIC_SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link to={service.path} className="hover:text-white transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Visit & Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F3C63F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{CLINIC_INFO.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F3C63F] shrink-0" aria-hidden="true" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-white transition-colors tabular-nums">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F3C63F] shrink-0" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#F3C63F] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-white/80">
                  {CLINIC_INFO.hours.map((row) => (
                    <div key={row.days}>
                      <span className="font-medium text-white">{row.days}:</span>{' '}
                      <span className="tabular-nums">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </li>
            </ul>
            <a
              href={CLINIC_INFO.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F3C63F] hover:text-white transition-colors pt-1"
            >
              <span>Get Google Maps Directions</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>
            &copy; {year} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link to="/contact" className="hover:text-white transition-colors">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
