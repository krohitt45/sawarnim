import type { ProjectDetailData } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { ProjectDiagram } from './ProjectDiagram';

interface HowItWorksProps {
  project: ProjectDetailData;
}

export function HowItWorks({ project }: HowItWorksProps) {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="System Architecture"
            title="How It Works."
            description={project.howItWorks.summary}
          />
        </Reveal>

        {/* Interactive Educational Diagram */}
        <Reveal>
          <ProjectDiagram
            nodes={project.howItWorks.diagramNodes}
            caption={project.howItWorks.diagramCaption}
          />
        </Reveal>

        {/* Step-by-Step Signal / Logic Breakdown */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.howItWorks.steps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-white p-6">
                <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                  Step {step.number}
                </span>
                <h3 className="font-display text-base font-bold text-[#0B1F4B]">{step.title}</h3>
                <p className="text-sm leading-relaxed text-[#475569]">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Technology Used Summary Strip (Unboxed clean typography) */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE8FF] bg-white px-6 py-5 sm:flex-row sm:items-center">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#2563EB]">Technology Used</p>
              <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                Core Domains &amp; Tools in This Project
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-semibold text-[#0B1F4B]">
              {project.technologies.map((tech, index) => (
                <span key={tech} className="inline-flex items-center gap-3">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                  )}
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
