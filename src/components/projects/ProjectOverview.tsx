import { AlertTriangle, CheckCircle2, Lightbulb } from 'lucide-react';
import type { ProjectDetailData } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { Reveal } from '../animations/Reveal';

interface ProjectOverviewProps {
  project: ProjectDetailData;
}

export function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        {/* Mandatory Safety Notice (when present, e.g. Fire Detection System) */}
        {project.safetyNote && (
          <Reveal>
            <div
              role="note"
              aria-label="Important Safety Note"
              className="flex items-start gap-4 rounded-2xl border border-[#F59E0B]/45 bg-[#FFFBEB] p-5 sm:p-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#B45309]">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <h2 className="font-display text-sm font-bold text-[#92400E]">
                  Important Safety Note
                </h2>
                <p className="text-sm leading-relaxed text-[#78350F]">{project.safetyNote}</p>
              </div>
            </div>
          </Reveal>
        )}

        {/* Overview + The Problem / Idea Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Project Overview */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Project Overview
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#0B1F4B]"
                style={{ textWrap: 'balance' }}
              >
                {project.overviewTitle}
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">
                {project.overviewDescription}
              </p>
            </div>
          </Reveal>

          {/* The Problem / Idea Exploration Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                  <Lightbulb className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#2563EB]">The Problem &amp; Idea</p>
                  <h3 className="font-display text-xl font-bold text-[#0B1F4B]">
                    {project.problemIdea.heading}
                  </h3>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#475569]">
                {project.problemIdea.summary}
              </p>

              <div className="space-y-2.5 border-t border-[#DCE8FF] pt-5">
                <p className="text-xs font-semibold text-[#0B1F4B]">
                  Key Questions Students Investigate
                </p>
                <ul className="space-y-2.5">
                  {project.problemIdea.explorationPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#334155]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
