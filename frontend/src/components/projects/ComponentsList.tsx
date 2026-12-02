import { Cpu, Info, Layers } from 'lucide-react';
import type { ProjectDetailData } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface ComponentsListProps {
  project: ProjectDetailData;
}

export function ComponentsList({ project }: ComponentsListProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-14">
        {/* Components / Building Blocks Grid */}
        <div className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Hardware & Building Blocks"
              title={project.componentsSectionTitle}
              description={project.componentsSectionSubtitle}
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.components.map((item) => (
              <StaggerItem key={item.name}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-6 transition-colors hover:border-[#2563EB] hover:bg-white">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Cpu className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0B1F4B]">{item.name}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569]">{item.role}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal>
            <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3.5 text-xs leading-relaxed text-[#64748B]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
              <p>{project.componentsDisclaimer}</p>
            </div>
          </Reveal>
        </div>

        {/* Optional Curated Project Examples (Smart Home, Python, Web Projects) */}
        {project.projectExamples && (
          <div className="space-y-8 border-t border-[#E5E7EB] pt-14">
            <Reveal>
              <SectionHeading
                eyebrow="What Students Can Build"
                title={project.projectExamples.heading}
                description={project.projectExamples.subtitle}
              />
            </Reveal>

            <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.projectExamples.items.map((example, index) => (
                <StaggerItem key={example.title}>
                  <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#2563EB]">
                        <span className="font-mono tabular-nums">Example 0{index + 1}</span>
                        <Layers className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                        {example.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {example.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        )}
      </Container>
    </section>
  );
}
