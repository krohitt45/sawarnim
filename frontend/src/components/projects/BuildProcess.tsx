import type { ProjectDetailData } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface BuildProcessProps {
  project: ProjectDetailData;
}

export function BuildProcess({ project }: BuildProcessProps) {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#EFF6FF]/55 py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Step-by-Step Exploration"
            title="The Build Process."
            description="Students work through structured stages so every connection, line of code, and test makes complete sense."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {project.buildProcess.map((step) => (
            <StaggerItem key={step.number}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-colors hover:border-[#2563EB]">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0B1F4B] font-mono text-xs font-bold text-white tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#0B1F4B]">{step.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-[#475569]">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
