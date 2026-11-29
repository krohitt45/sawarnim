import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { SchoolWorkshopConcept } from '../../data/schoolsPartnership';

interface WorkshopCardProps {
  workshop: SchoolWorkshopConcept;
}

export function WorkshopCard({ workshop }: WorkshopCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-[0_20px_42px_-28px_rgba(11,31,75,0.22)] sm:p-7">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-mono font-bold text-[#2563EB]">Workshop {workshop.number}</span>
          <span className="font-medium text-[#64748B]">{workshop.suitableLevel}</span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B]">
            {workshop.topic}
          </h3>
          <p className="text-sm leading-relaxed text-[#475569]">{workshop.summary}</p>
        </div>

        <div className="space-y-2 border-t border-[#F1F5F9] pt-4">
          <p className="text-xs font-semibold text-[#0B1F4B]">What Students Explore</p>
          <ul className="space-y-1.5">
            {workshop.whatStudentsExplore.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#DCE8FF] bg-[#F8FBFF] p-3.5 space-y-1">
          <p className="text-[11px] font-semibold text-[#2563EB]">Example Hands-On Activity</p>
          <p className="text-xs leading-relaxed text-[#0B1F4B]">{workshop.exampleActivity}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4">
        <Link
          to="/schools/contact"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
        >
          <span>Inquire About This Workshop</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        <Link
          to={workshop.relatedProgramPath}
          className="text-xs font-medium text-[#64748B] hover:text-[#0B1F4B]"
        >
          Related Track
        </Link>
      </div>
    </article>
  );
}
