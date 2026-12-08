import { useState } from 'react';
import { Info } from 'lucide-react';
import { PageSEO } from '../components/PageSEO';
import { TeamCard } from '../components/TeamCard';
import { useBooking } from '../context/BookingContext';
import { CLINIC_INFO } from '../data/contact';
import { TEAM_MEMBERS, type TeamMember } from '../data/team';

const DEPARTMENTS: ('All' | TeamMember['department'])[] = [
  'All',
  'Physiotherapy',
  'Chiropractic',
  'Acupuncture',
  'Dietitian',
  'Massage Therapy',
];

export function Team() {
  const [department, setDepartment] = useState<'All' | TeamMember['department']>('All');
  const { openBooking } = useBooking();

  const filtered =
    department === 'All'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((member) => member.department === department);

  return (
    <>
      <PageSEO
        title="Our Team | Cityscape Sewa Physiotherapy, Massage & Chiropractor"
        description="Meet the physiotherapists, chiropractor, acupuncturist, registered dietitian, and massage therapists published on Cityscape Sewa Clinic."
        canonicalPath="/team"
      />

      <section className="bg-[#E8F4F1] border-b border-[#123F46]/10 py-14 sm:py-18">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold text-[#167C80]">
              Practitioner Directory
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold text-[#123F46] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Meet Our Multidisciplinary Team
            </h1>
            <p className="text-base sm:text-lg text-[#263238]/85 leading-relaxed">
              Experienced clinicians working across physiotherapy, chiropractic care, Traditional Chinese Medicine acupuncture, registered nutrition, and massage therapy.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#FAFCFB]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="rounded-xl bg-[#F2F5F5] border border-[#123F46]/10 px-4 py-3.5 flex items-start gap-3 text-sm text-[#263238]/85">
            <Info className="w-5 h-5 text-[#167C80] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Practitioner profiles and qualifications are preserved from published clinic records. Schedules may change—please call{' '}
              <a href={CLINIC_INFO.phoneHref} className="font-semibold text-[#123F46] underline tabular-nums">
                {CLINIC_INFO.phone}
              </a>{' '}
              to confirm current practitioner availability before your visit.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F2F5F5] border border-[#123F46]/10"
            role="group"
            aria-label="Filter team by department"
          >
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setDepartment(dept)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  department === dept
                    ? 'bg-white text-[#123F46] shadow-xs font-semibold'
                    : 'text-[#263238]/75 hover:text-[#123F46]'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <TeamCard
                key={member.id}
                member={member}
                onBookDepartment={(dept, name) =>
                  openBooking({ department: dept, notes: `Preferred practitioner: ${name}` })
                }
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
