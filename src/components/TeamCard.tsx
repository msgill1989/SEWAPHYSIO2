import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { TeamMember } from '../data/team';
import { OptimizedImage } from './OptimizedImage';

interface TeamCardProps {
  member: TeamMember;
  onBookDepartment: (department: string, practitionerName: string) => void;
}

export function TeamCard({ member, onBookDepartment }: TeamCardProps) {
  const [expanded, setExpanded] = useState(false);

  const initials = member.name
    .split(' ')
    .filter((p) => !p.startsWith('Dr.'))
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const hasMultipleParagraphs = member.bio.length > 1 || member.bio[0].length > 200;
  const previewParagraph =
    !expanded && member.bio[0].length > 200
      ? `${member.bio[0].slice(0, 195).trimEnd()}...`
      : member.bio[0];

  return (
    <article className="group flex flex-col rounded-2xl bg-white border border-[#123F46]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[4/4] bg-[#E8F4F1] overflow-hidden relative">
        {member.imageJpg ? (
          <OptimizedImage
            src={member.imageJpg}
            webpSrc={member.imageWebp}
            alt={member.imageAlt || `${member.name}, ${member.designation}`}
            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#E8F4F1] to-[#F2F5F5] text-[#123F46] p-6 text-center">
            <span className="font-display text-4xl font-bold tracking-tight text-[#167C80]">
              {initials}
            </span>
            {member.photoNote && (
              <span className="mt-2 text-xs text-[#263238]/65">{member.photoNote}</span>
            )}
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="text-xs font-semibold text-[#167C80] flex flex-wrap items-center gap-1.5">
          <span>{member.department}</span>
          {member.credentials && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span>{member.credentials}</span>
            </>
          )}
        </div>

        <h3 className="mt-1.5 font-display text-xl font-bold text-[#123F46]">
          {member.name}
        </h3>

        <p className="text-sm font-medium text-[#263238]/75 mt-0.5">
          {member.designation}
          {member.experienceSummary ? ` · ${member.experienceSummary}` : ''}
        </p>

        <div className="mt-4 space-y-2.5 text-sm text-[#263238]/85 leading-relaxed flex-1">
          <p>{previewParagraph}</p>
          {expanded &&
            member.bio.slice(1).map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
        </div>

        <div className="mt-5 pt-4 border-t border-[#123F46]/8 flex items-center justify-between gap-3">
          {hasMultipleParagraphs ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#167C80] hover:text-[#123F46] transition-colors cursor-pointer"
            >
              <span>{expanded ? 'Show Less' : 'Read Full Bio'}</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <span className="text-xs text-[#263238]/60">Clinic Directory</span>
          )}

          <button
            type="button"
            onClick={() => onBookDepartment(member.department, member.name)}
            className="px-3.5 py-2 rounded-lg bg-[#E8F4F1] text-[#123F46] text-xs font-semibold hover:bg-[#167C80] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Request Visit
          </button>
        </div>
      </div>
    </article>
  );
}
