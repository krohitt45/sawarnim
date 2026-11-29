import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { SchoolProgramCategoryDetail } from '../../data/schoolsPartnership';
import { Reveal } from '../animations/Reveal';

interface ProgramCategorySectionProps {
  program: SchoolProgramCategoryDetail;
}

export function ProgramCategorySection({ program }: ProgramCategorySectionProps) {
  return (
    <Reveal>
      <article className="rounded-3xl border border-[#DCE8FF] bg-white p-6 transition-colors hover:border-[#2563EB] sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Identity & Overview */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-xs font-bold text-[#2563EB]">
              {program.number} · {program.category}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
              {program.name}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              {program.whatStudentsExplore}
            </p>

            <div className="border-t border-[#E5E7EB] pt-4 space-y-2">
              <p className="text-xs font-semibold text-[#64748B]">Suitable Progression</p>
              <p className="text-sm font-semibold text-[#0B1F4B]">{program.suitableProgression}</p>
            </div>

            <div className="pt-2">
              <Link
                to={program.programPath}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
              >
                <span>{program.programLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Concepts, Activities & Example Projects */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#0B1F4B]">Important Concepts</h3>
              <ul className="space-y-2">
                {program.importantConcepts.map((concept) => (
                  <li key={concept} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{concept}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-[#0B1F4B]">Example Activities</h3>
                <ul className="space-y-2">
                  {program.exampleActivities.map((activity) => (
                    <li key={activity} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[#DCE8FF] pt-3">
                <p className="text-[11px] font-semibold text-[#64748B]">Example Projects</p>
                <p className="mt-1 text-xs font-semibold text-[#0B1F4B]">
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
