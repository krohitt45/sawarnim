import { CheckCircle2, GraduationCap, Layers, MonitorSmartphone } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { Container } from '../ui/Container';
import { Card } from '../ui/Card';
import { Reveal } from '../animations/Reveal';

interface ProgramOverviewProps {
  program: ProgramDetailData;
}

export function ProgramOverview({ program }: ProgramOverviewProps) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Introduction & Practical Activities */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <p className="type-label text-[#2563EB]">Program Overview</p>
                <h2 className="type-h2 text-[#0B1F4B]">{program.introHeading}</h2>
              </div>

              <div className="space-y-4">
                {program.introParagraphs.map((paragraph) => (
                  <p key={paragraph} className="type-body-lg">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="border-t border-[#E5E7EB] pt-6 space-y-4">
                <h3 className="type-h3 text-[#0B1F4B]">Practical Hands-On Activities</h3>
                <ul className="space-y-3">
                  {program.practicalActivities.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#334155] sm:text-[0.95rem]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Structured Program Profile Panel */}
            <div className="lg:col-span-5">
              <Card surface="subtle" padding="lg" className="relative overflow-hidden border-[#7C3AED]/20 bg-gradient-to-br from-[#F5F9FF] via-white to-[#F8F5FF] space-y-6 shadow-[0_18px_40px_-20px_rgba(37,99,235,0.22)]">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]" aria-hidden="true" />
                <div className="pt-1">
                  <p className="type-label text-[#7C3AED]">Program Snapshot</p>
                  <h3 className="mt-2 type-h3 text-[#0F172A]">
                    Designed for School Learners
                  </h3>
                </div>

                <dl className="divide-y divide-[#E2E8F0]">
                  <div className="flex items-start gap-3.5 py-4 first:pt-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white shadow-sm">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#64748B]">
                        Recommended Classes
                      </dt>
                      <dd className="mt-0.5 font-display text-sm font-bold text-[#0F172A]">
                        {program.gradeRange}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white shadow-sm">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#64748B]">Learning Stage</dt>
                      <dd className="mt-0.5 font-display text-sm font-bold text-[#0F172A]">
                        {program.level}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 py-4 last:pb-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#06B6D4] to-[#10B981] text-white shadow-sm">
                      <MonitorSmartphone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold text-[#64748B]">Learning Format</dt>
                      <dd className="mt-0.5 text-sm font-medium text-[#0F172A]">
                        {program.learningFormats.join(' · ')}
                      </dd>
                    </div>
                  </div>
                </dl>

                <p className="border-t border-[#DCE8FF] pt-4 text-xs leading-relaxed text-[#64748B]">
                  Batch schedules and recommended starting pathways are tailored during a guided
                  free demo session based on each student&apos;s grade level and curiosity.
                </p>
              </Card>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
