import { BookOpen, Hammer, Layers, Puzzle, Presentation } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { LEARNING_METHODS } from '../../data/learningJourney';

const METHOD_ICONS = [BookOpen, Hammer, Layers, Puzzle, Presentation];

export function LearningMethods() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="How Students Learn"
            title="Not Just Classes. A Complete Learning Experience."
            description="Every module cycles through five active stages so concepts stick naturally through experimentation and creation."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LEARNING_METHODS.map((method, index) => {
            const Icon = METHOD_ICONS[index] ?? BookOpen;
            return (
              <StaggerItem key={method.title}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-[#F8FAFF]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#94A3B8]">
                        {method.step}
                      </span>
                    </div>

                    <div>
                      <h3 className="type-h4 text-[#0B1F4B]">{method.title}</h3>
                      <p className="mt-1 text-xs font-semibold text-[#2563EB]">
                        {method.subtitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                        {method.description}
                      </p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
