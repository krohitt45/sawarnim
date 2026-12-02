import { Check } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const SKILL_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.orange,
  DOMAIN_ACCENTS.pink,
];

interface SkillsGridProps {
  program: ProgramDetailData;
}

export function SkillsGrid({ program }: SkillsGridProps) {
  return (
    <section className="border-y border-[#E2E8F0] bg-gradient-to-br from-[#F0FDFF] via-[#F5F9FF] to-[#F8F5FF] py-16 sm:py-20">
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
            <p className="mb-4 font-display text-sm font-bold text-[#0F172A]">
              Key Learning Areas
            </p>
            <StaggerContainer className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {program.whatStudentsLearn.map((topic, index) => {
                const style = SKILL_ACCENTS[index % SKILL_ACCENTS.length];
                return (
                  <StaggerItem key={topic}>
                    <div
                      className={`relative h-full overflow-hidden rounded-xl border ${style.border} ${style.cardBg} p-4 transition-all duration-250 hover:-translate-y-1 ${style.hoverBorder} ${style.hoverShadow}`}
                    >
                      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                      <span className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tabular-nums ${style.iconBg} ${style.iconText}`}>
                        0{index + 1}
                      </span>
                      <p className="mt-2 font-display text-sm font-bold text-[#0F172A]">
                        {topic}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

          {/* Practical Skills List */}
          <div className="lg:col-span-5">
            <p className="mb-4 font-display text-sm font-bold text-[#0F172A]">
              Practical Skills Developed
            </p>
            <div className="relative overflow-hidden rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-br from-white via-[#FAF8FF] to-[#F5F9FF] p-6 shadow-[0_16px_34px_-20px_rgba(124,58,237,0.22)]">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#10B981]" aria-hidden="true" />
              <ul className="space-y-3.5 pt-1">
                {program.skills.map((skill, idx) => {
                  const style = SKILL_ACCENTS[idx % SKILL_ACCENTS.length];
                  return (
                    <li key={skill} className="flex items-start gap-3 text-sm text-[#334155]">
                      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${style.iconBg} ${style.iconText}`}>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="font-medium text-[#0F172A]">{skill}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
