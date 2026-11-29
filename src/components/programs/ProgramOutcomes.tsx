import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface ProgramOutcomesProps {
  program: ProgramDetailData;
}

export function ProgramOutcomes({ program }: ProgramOutcomesProps) {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Student Outcomes"
            title={`What Students Gain From ${program.name}`}
            description="Durable habits of technical thinking, curiosity, and creative confidence that extend well beyond a single term."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {program.outcomes.map((outcome, index) => (
            <StaggerItem key={outcome.title}>
              <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-[0_14px_30px_-20px_rgba(11,31,75,0.16)]">
                <p className="font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                  0{index + 1}
                </p>
                <h3 className="mt-3 type-h4 text-[#0B1F4B]">{outcome.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {outcome.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Learning Format Availability Strip */}
        <Reveal>
          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFF] p-6 sm:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Online Cohorts</p>
              <Link
                to="/online-learning"
                className="mt-1 inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B1F4B] hover:text-[#2563EB]"
              >
                <span>Explore Online Learning</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Studio Labs</p>
              <Link
                to="/offline-learning"
                className="mt-1 inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B1F4B] hover:text-[#2563EB]"
              >
                <span>Explore Offline Learning</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#64748B]">Campus Integration</p>
              <Link
                to="/schools"
                className="mt-1 inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#0B1F4B] hover:text-[#2563EB]"
              >
                <span>Explore School Programs</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
