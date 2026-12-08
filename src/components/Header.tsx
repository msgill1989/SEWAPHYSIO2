import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useBooking } from '../context/BookingContext';
import { CLINIC_INFO } from '../data/contact';
import { CLINIC_SERVICES } from '../data/services';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleBookClick = () => {
    setMobileOpen(false);
    openBooking();
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 py-1.5 border-b-2 ${
      isActive
        ? 'text-[#F3C63F] border-[#F3C63F] font-semibold'
        : 'text-white/90 border-transparent hover:text-[#F3C63F] hover:border-[#F3C63F]/45'
    }`;

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-[#165242]/95 backdrop-blur-md border-b border-white/12 shadow-md'
          : 'bg-[#165242] border-b border-white/10'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand wordmark + logo, single-line */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-md"
        >
          <img
            src="/images/clinic/logo.png"
            alt="Cityscape Sewa Clinic Logo"
            className="w-9 h-9 rounded-full object-cover shrink-0 bg-white border border-white/25"
          />
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {CLINIC_INFO.brandShort}
          </span>
        </Link>

        {/* Zone 2: Primary navigation links, single-line */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1 text-sm font-medium transition-colors duration-150 py-1.5 border-b-2 cursor-pointer ${
                isServicesActive
                  ? 'text-[#F3C63F] border-[#F3C63F] font-semibold'
                  : 'text-white/90 border-transparent hover:text-[#F3C63F] hover:border-[#F3C63F]/45'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                  role="menu"
                  aria-label="Clinic Services"
                  className="absolute left-0 top-full mt-2.5 w-72 rounded-xl bg-white border border-[#123F46]/12 shadow-xl py-2 z-50"
                >
                  <Link
                    to="/services"
                    role="menuitem"
                    onClick={() => setServicesOpen(false)}
                    className="block px-4 py-2.5 text-sm font-semibold text-[#123F46] hover:bg-[#E8F4F1] transition-colors border-b border-[#123F46]/8"
                  >
                    All Clinic Services
                  </Link>
                  {CLINIC_SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      role="menuitem"
                      onClick={() => setServicesOpen(false)}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        location.pathname === service.path
                          ? 'bg-[#E8F4F1] text-[#123F46] font-semibold'
                          : 'text-[#263238] hover:bg-[#F2F5F5] hover:text-[#123F46]'
                      }`}
                    >
                      {service.title}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink to="/team" className={navLinkClass}>
            Our Team
          </NavLink>
          <NavLink to="/reviews" className={navLinkClass}>
            Reviews
          </NavLink>
          <NavLink to="/gallery" className={navLinkClass}>
            Gallery
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#F3C63F] text-[#123F46] text-sm font-bold hover:bg-[#FAD45B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
          >
            Book an Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#FAFCFB] border-t border-[#123F46]/10 px-4 py-5 space-y-1.5 shadow-xl max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive ? 'bg-[#E8F4F1] text-[#123F46] font-semibold' : 'text-[#263238] hover:bg-[#F2F5F5]'
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive ? 'bg-[#E8F4F1] text-[#123F46] font-semibold' : 'text-[#263238] hover:bg-[#F2F5F5]'
                }`
              }
            >
              About Us
            </NavLink>

            <div>
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium text-[#263238] hover:bg-[#F2F5F5] cursor-pointer"
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileServicesOpen && (
                <div className="mt-1 ml-3 pl-3 border-l border-[#123F46]/15 space-y-1">
                  <Link
                    to="/services"
                    className="block px-3 py-2 rounded-md text-sm font-semibold text-[#123F46] hover:bg-[#E8F4F1]"
                  >
                    All Clinic Services
                  </Link>
                  {CLINIC_SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={service.path}
                      className="block px-3 py-2 rounded-md text-sm text-[#263238] hover:bg-[#E8F4F1]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/team"
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive ? 'bg-[#E8F4F1] text-[#123F46] font-semibold' : 'text-[#263238] hover:bg-[#F2F5F5]'
                }`
              }
            >
              Our Team
            </NavLink>
            <NavLink
              to="/reviews"
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive ? 'bg-[#E8F4F1] text-[#123F46] font-semibold' : 'text-[#263238] hover:bg-[#F2F5F5]'
                }`
              }
            >
              Patient Reviews
            </NavLink>
            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive ? 'bg-[#E8F4F1] text-[#123F46] font-semibold' : 'text-[#263238] hover:bg-[#F2F5F5]'
                }`
              }
            >
              Gallery
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `block px-3.5 py-2.5 rounded-lg text-base font-medium ${
                  isActive ? 'bg-[#E8F4F1] text-[#123F46] font-semibold' : 'text-[#263238] hover:bg-[#F2F5F5]'
                }`
              }
            >
              Contact
            </NavLink>

            <div className="pt-3 border-t border-[#123F46]/10 space-y-2.5">
              <button
                type="button"
                onClick={handleBookClick}
                className="w-full py-3 px-4 rounded-lg bg-[#F3C63F] text-[#123F46] text-sm font-bold hover:bg-[#FAD45B] transition-colors cursor-pointer"
              >
                Book an Appointment
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="w-full py-3 px-4 rounded-lg bg-[#E8F4F1] text-[#123F46] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#167C80]/15 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call {CLINIC_INFO.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
