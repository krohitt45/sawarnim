import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { SchoolWorkshopConcept } from '../../data/schoolsPartnership';
import { getProgramAccent } from '../../lib/themeAccents';

interface WorkshopCardProps {
  workshop: SchoolWorkshopConcept;
}

export function WorkshopCard({ workshop }: WorkshopCardProps) {
  const style = getProgramAccent(workshop.relatedProgramPath || workshop.topic);

  return (
    <article
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border ${style.border} ${style.cardBg} p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient} sm:p-7`}
    >
      <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
      <div className="space-y-4 pt-1">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className={`inline-flex rounded-full px-3 py-0.5 font-mono font-bold ${style.iconBg} ${style.iconText}`}>
            Workshop {workshop.number}
          </span>
          <span className="font-medium text-[#64748B]">{workshop.suitableLevel}</span>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A]">
            {workshop.topic}
          </h3>
          <p className="text-sm leading-relaxed text-[#475569]">{workshop.summary}</p>
        </div>

        <div className="space-y-2 border-t border-[#E2E8F0] pt-4">
          <p className="text-xs font-semibold text-[#0F172A]">What Students Explore</p>
          <ul className="space-y-1.5">
            {workshop.whatStudentsExplore.map((point) => (
              <li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.textAccent}`} aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`rounded-xl border ${style.border} bg-white/80 p-3.5 space-y-1`}>
          <p className={`text-[11px] font-semibold ${style.textAccent}`}>Example Hands-On Activity</p>
          <p className="text-xs leading-relaxed text-[#0F172A]">{workshop.exampleActivity}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
        <Link
          to="/schools/contact"
          className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}
        >
          <span>Inquire About This Workshop</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>

        <Link
          to={workshop.relatedProgramPath}
          className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
        >
          Related Track
        </Link>
      </div>
    </article>
  );
}
