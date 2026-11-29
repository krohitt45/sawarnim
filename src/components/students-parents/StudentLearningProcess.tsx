import { STUDENT_LEARNING_STEPS, type LearningProcessStep } from '../../data/studentsParents';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface StudentLearningProcessProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  steps?: LearningProcessStep[];
}

export function StudentLearningProcess({
  eyebrow = 'How You Learn',
  title = 'Understand First. Build Real Things. Improve as You Go.',
  description = 'Every concept turns into active exploration—helping you build lasting understanding through hands-on experimentation.',
  steps = STUDENT_LEARNING_STEPS,
}: StudentLearningProcessProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        </Reveal>

        <div className="relative">
          {/* Desktop connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-8 hidden h-px bg-gradient-to-r from-[#2563EB]/20 via-[#2563EB]/55 to-[#2563EB]/20 lg:block"
          />

          {/* Mobile vertical connecting rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-7 top-6 w-px bg-[#BFDBFE] lg:hidden"
          />

          <StaggerContainer className="grid grid-cols-1 gap-4 lg:grid-cols-6">
            {steps.map((step) => (
              <StaggerItem key={step.number}>
                <div className="relative flex h-full items-start gap-4 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-5 transition-colors hover:border-[#2563EB] hover:bg-white lg:flex-col lg:gap-3">
                  <span className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F4B] font-mono text-xs font-bold text-white tabular-nums">
                    {step.number}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-sm font-bold text-[#0B1F4B] sm:text-base">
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
