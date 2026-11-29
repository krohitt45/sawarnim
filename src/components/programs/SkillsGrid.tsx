import { Check } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface SkillsGridProps {
  program: ProgramDetailData;
}

export function SkillsGrid({ program }: SkillsGridProps) {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Core Concepts & Skills"
            title={`What Students Explore in ${program.name}`}
            description="Focused foundational concepts paired with practical engineering habits students carry into every future build."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Topics Grid */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-display text-sm font-bold text-[#0B1F4B]">
              Key Learning Areas
            </p>
            <StaggerContainer className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {program.whatStudentsLearn.map((topic, index) => (
                <StaggerItem key={topic}>
                  <div className="h-full rounded-xl border border-[#DCE8FF] bg-white p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/45">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-[#2563EB]">
                      0{index + 1}
                    </span>
                    <p className="mt-1.5 font-display text-sm font-bold text-[#0B1F4B]">
                      {topic}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* Practical Skills List */}
          <div className="lg:col-span-5">
            <p className="mb-4 font-display text-sm font-bold text-[#0B1F4B]">
              Practical Skills Developed
            </p>
            <div className="rounded-2xl border border-[#DCE8FF] bg-white p-6">
              <ul className="space-y-3.5">
                {program.skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-3 text-sm text-[#334155]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-[#F3F7FF] text-[#2563EB]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-medium text-[#111827]">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
