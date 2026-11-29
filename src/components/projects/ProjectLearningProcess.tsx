import { PROJECT_LEARNING_PROCESS } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export function ProjectLearningProcess() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="How Innovation Happens"
            title="Every Project Starts With a Question."
            description="Students follow a real engineering rhythm—moving thoughtfully from curiosity and planning to testing, iteration, and confident presentation."
          />
        </Reveal>

        {/* Connected 7-Step Visual Timeline */}
        <div className="relative">
          {/* Desktop horizontal connecting track behind top row */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 right-6 top-8 hidden h-px bg-gradient-to-r from-[#2563EB]/20 via-[#2563EB]/50 to-[#2563EB]/20 lg:block"
          />

          <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
            {PROJECT_LEARNING_PROCESS.map((stage) => (
              <StaggerItem key={stage.number}>
                <div className="relative flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5 transition-colors duration-200 hover:border-[#2563EB] hover:bg-white">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B1F4B] font-mono text-xs font-bold text-white tabular-nums">
                        {stage.number}
                      </span>
                      <span className="text-xs font-semibold text-[#2563EB]">{stage.label}</span>
                    </div>

                    <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                      {stage.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-[#475569]">{stage.description}</p>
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
