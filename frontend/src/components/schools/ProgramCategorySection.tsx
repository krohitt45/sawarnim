import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { SchoolProgramCategoryDetail } from '../../data/schoolsPartnership';
import { Reveal } from '../animations/Reveal';
import { getProgramAccent } from '../../lib/themeAccents';

interface ProgramCategorySectionProps {
  program: SchoolProgramCategoryDetail;
}

export function ProgramCategorySection({ program }: ProgramCategorySectionProps) {
  const style = getProgramAccent(program.programPath || program.name);

  return (
    <Reveal>
      <article
        className={`relative overflow-hidden rounded-3xl border ${style.border} ${style.cardBg} p-6 transition-all duration-300 ${style.hoverBorder} ${style.hoverShadow} sm:p-8 lg:p-10`}
      >
        <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
        <div className="grid grid-cols-1 gap-8 pt-1 lg:grid-cols-12">
          {/* Left Identity & Overview */}
          <div className="space-y-4 lg:col-span-5">
            <span className={`inline-flex rounded-full px-3 py-0.5 font-mono text-xs font-bold ${style.iconBg} ${style.iconText}`}>
              {program.number} · {program.category}
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              {program.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              {program.whatStudentsExplore}
            </p>

            <div className="border-t border-[#E2E8F0] pt-4 space-y-2">
              <p className="text-xs font-semibold text-[#64748B]">Suitable Progression</p>
              <p className="text-sm font-semibold text-[#0F172A]">{program.suitableProgression}</p>
            </div>

            <div className="pt-2">
              <Link
                to={program.programPath}
                className={`group inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}
              >
                <span>{program.programLabel}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Concepts, Activities & Example Projects */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white/90 p-5 space-y-3 shadow-xs">
              <h3 className="font-display text-sm font-bold text-[#0F172A]">Important Concepts</h3>
              <ul className="space-y-2">
                {program.importantConcepts.map((concept) => (
                  <li key={concept} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                    <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.textAccent}`} aria-hidden="true" />
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white/90 p-5 shadow-xs">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-[#0F172A]">Example Activities</h3>
                <ul className="space-y-2">
                  {program.exampleActivities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                      <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.textAccent}`} aria-hidden="true" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#E2E8F0] pt-3">
                <p className="text-[11px] font-semibold text-[#64748B]">Example Projects</p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                  {program.exampleProjects.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
