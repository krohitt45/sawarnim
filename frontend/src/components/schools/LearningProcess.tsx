import {
  SCHOOL_LEARNING_PROCESS,
  type SchoolProcessStep,
} from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const PROCESS_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.orange,
  DOMAIN_ACCENTS.amber,
  DOMAIN_ACCENTS.pink,
];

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
    <section className="border-y border-[#E2E8F0] bg-gradient-to-br from-[#F8F5FF] via-[#F5F9FF] to-[#F0FDFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        {/* Horizontal Desktop Timeline / Vertical Mobile Timeline */}
        <div className="relative">
          {/* Desktop horizontal line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-8 hidden h-[2px] bg-gradient-to-r from-[#2563EB]/30 via-[#7C3AED]/55 to-[#06B6D4]/30 lg:block"
          />

          {/* Mobile vertical line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-7 top-6 w-[2px] bg-gradient-to-b from-[#2563EB]/40 via-[#7C3AED]/40 to-[#06B6D4]/40 lg:hidden"
          />

          <StaggerContainer
            className={
              steps.length === 6
                ? 'grid grid-cols-1 gap-4 lg:grid-cols-6'
                : 'grid grid-cols-1 gap-4 lg:grid-cols-7'
            }
          >
            {steps.map((step, idx) => {
              const style = PROCESS_ACCENTS[idx % PROCESS_ACCENTS.length];
              return (
                <StaggerItem key={step.number}>
                  <div
                    className={`relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-5 transition-all duration-250 hover:-translate-y-1 ${style.hoverBorder} ${style.hoverShadow} lg:flex-col lg:gap-3`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                    <span className={`relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} font-mono text-xs font-bold tabular-nums`}>
                      {step.number}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#0F172A]">
                        {step.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#475569]">{step.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
