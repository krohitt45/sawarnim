import {
  SCHOOL_LEARNING_PROCESS,
  type SchoolProcessStep,
} from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface LearningProcessProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: SchoolProcessStep[];
}

export function LearningProcess({
  eyebrow = 'Learning Experience',
  title = 'Students Learn by Doing.',
  description = 'A clear seven-stage engineering cycle turns classroom theory into active experimentation, debugging, and confident presentation.',
  steps = SCHOOL_LEARNING_PROCESS,
}: LearningProcessProps) {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        {/* Horizontal Desktop Timeline / Vertical Mobile Timeline */}
        <div className="relative">
          {/* Desktop horizontal line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-8 hidden h-px bg-gradient-to-r from-[#2563EB]/20 via-[#2563EB]/55 to-[#2563EB]/20 lg:block"
          />

          {/* Mobile vertical line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-7 top-6 w-px bg-[#BFDBFE] lg:hidden"
          />

          <StaggerContainer
            className={
              steps.length === 6
                ? 'grid grid-cols-1 gap-4 lg:grid-cols-6'
                : 'grid grid-cols-1 gap-4 lg:grid-cols-7'
            }
          >
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="relative flex h-full items-start gap-4 rounded-2xl border border-[#DCE8FF] bg-white p-5 transition-colors hover:border-[#2563EB] lg:flex-col lg:gap-3">
                  <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F4B] font-mono text-xs font-bold text-white tabular-nums">
                    {step.number}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                      {step.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#475569]">{step.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
