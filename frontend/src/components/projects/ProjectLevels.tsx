import { PROJECT_PROGRESSION_LEVELS } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export function ProjectLevels() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Gradual Mastery"
            title="Four Levels of Project Growth."
            description="Every student progresses naturally at their own pace—moving from guided first experiments to independent innovation concepts without artificial rush."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROJECT_PROGRESSION_LEVELS.map((tier, index) => (
            <StaggerItem key={tier.level}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE8FF] bg-gradient-to-b from-[#F8FBFF] to-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]">
                <div className="space-y-4">
                  {/* Discrete 4-bar visual progression indicator (no fake percentages) */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-bold text-[#2563EB]">{tier.level}</span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {[0, 1, 2, 3].map((step) => (
                        <span
                          key={step}
                          className={`h-1.5 w-4 rounded-full ${
                            step <= index ? 'bg-[#2563EB]' : 'bg-[#DCE8FF]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold text-[#0B1F4B]">{tier.title}</h3>
                    <p className="text-xs font-medium text-[#64748B]">{tier.tagline}</p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569]">{tier.description}</p>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#E5E7EB] pt-4 text-xs font-medium text-[#334155]">
                  {tier.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
