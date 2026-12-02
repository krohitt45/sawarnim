import { Compass, Code2, Wrench, Sparkles, ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { LEARNING_PHILOSOPHY_PRINCIPLES } from '../../data/learningJourney';

const PRINCIPLE_ICONS = [Compass, Code2, Wrench, Sparkles];

export function LearningPhilosophy() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Educational Philosophy"
            title="Every Great Creator Starts With Curiosity."
            description="We believe technology education should evolve with a student's age, curiosity and confidence. Students begin by exploring how technology works, then learn to create with code, experiment with electronics, build robots and develop real-world projects."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_PHILOSOPHY_PRINCIPLES.map((item, idx) => {
            const Icon = PRINCIPLE_ICONS[idx] ?? Compass;
            return (
              <StaggerItem key={item.title}>
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-[0_14px_30px_-20px_rgba(11,31,75,0.16)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#94A3B8]">
                        {item.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="type-h3 text-[#0B1F4B]">{item.title}</h3>
                      <p className="mt-1 text-xs font-semibold text-[#2563EB]">{item.subtitle}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {idx < LEARNING_PHILOSOPHY_PRINCIPLES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none hidden lg:flex absolute -right-3.5 top-1/2 z-10 h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE8FF] bg-white text-[#2563EB]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
