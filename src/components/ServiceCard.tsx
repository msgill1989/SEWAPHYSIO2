import { Link } from 'react-router-dom';
import { Activity, Apple, ArrowRight, Bone, HandHeart, Sparkles } from 'lucide-react';
import type { ClinicService } from '../data/services';
import { OptimizedImage } from './OptimizedImage';

interface ServiceCardProps {
  service: ClinicService;
  index: number;
  variant?: 'featured' | 'standard';
  onBookService: (department: string) => void;
}

const SERVICE_ICONS = {
  Activity,
  Bone,
  Sparkles,
  Apple,
  HandHeart,
};

export function ServiceCard({
  service,
  index,
  variant = 'standard',
  onBookService,
}: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.iconName];
  const numberLabel = String(index + 1).padStart(2, '0');

  if (variant === 'featured') {
    return (
      <article className="group grid grid-cols-1 sm:grid-cols-12 rounded-2xl bg-white border border-[#123F46]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
        <Link
          to={service.path}
          className="sm:col-span-5 block aspect-[4/3] sm:aspect-auto sm:h-full overflow-hidden bg-[#F2F5F5]"
        >
          <OptimizedImage
            src={service.imageJpg}
            webpSrc={service.imageWebp}
            alt={service.imageAlt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[#167C80] mb-3">
              <span className="tabular-nums">{numberLabel}. {service.shortTitle}</span>
              <Icon className="w-4 h-4 text-[#167C80] shrink-0" aria-hidden="true" />
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#123F46]">
              <Link to={service.path} className="hover:text-[#167C80] transition-colors">
                {service.title}
              </Link>
            </h3>

            <p className="mt-2.5 text-sm sm:text-base text-[#263238]/80 leading-relaxed">
              {service.summary}
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-[#123F46]/8 flex flex-wrap items-center justify-between gap-3">
            <Link
              to={service.path}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123F46] hover:text-[#167C80] transition-colors whitespace-nowrap"
            >
              <span>Learn More</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => onBookService(service.departmentValue)}
              className="px-4 py-2 rounded-lg bg-[#167C80] text-white text-xs font-semibold hover:bg-[#123F46] transition-colors whitespace-nowrap cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-[#123F46]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link to={service.path} className="block aspect-[4/3] overflow-hidden bg-[#F2F5F5]">
        <OptimizedImage
          src={service.imageJpg}
          webpSrc={service.imageWebp}
          alt={service.imageAlt}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex-1 p-6 flex flex-col">
        <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[#167C80] mb-3">
          <span className="tabular-nums">{numberLabel}. {service.shortTitle}</span>
          <Icon className="w-4 h-4 text-[#167C80] shrink-0" aria-hidden="true" />
        </div>

        <h3 className="font-display text-xl font-bold text-[#123F46]">
          <Link to={service.path} className="hover:text-[#167C80] transition-colors">
            {service.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-[#263238]/80 leading-relaxed flex-1">
          {service.summary}
        </p>

        <div className="mt-6 pt-4 border-t border-[#123F46]/8 flex items-center justify-between gap-3">
          <Link
            to={service.path}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123F46] hover:text-[#167C80] transition-colors whitespace-nowrap"
          >
            <span>Learn More</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={() => onBookService(service.departmentValue)}
            className="px-3.5 py-2 rounded-lg bg-[#E8F4F1] text-[#123F46] text-xs font-semibold hover:bg-[#167C80] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </article>
  );
}
