import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { PROJECT_EVOLUTION_STAGES } from '../../data/learningJourney';

export function ProjectProgression() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Project Complexity"
            title="From First Experiment. To Your Own Creation."
            description="Watch how student builds grow in ambition and craftsmanship from early middle school through Class 12 capstones."
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>Explore Student Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <div className="relative">
          {/* Vertical Spine on Desktop & Mobile */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-5 top-8 w-[2px] bg-[#DBEAFE] lg:left-6"
          />

          <StaggerContainer className="space-y-6">
            {PROJECT_EVOLUTION_STAGES.map((item) => (
              <StaggerItem key={item.stage}>
                <div className="relative pl-14 lg:pl-16">
                  {/* Stage Number Marker */}
                  <span className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB] bg-[#2563EB] font-mono text-xs font-semibold tabular-nums text-white shadow-sm lg:h-12 lg:w-12">
                    {item.stage}
                  </span>

                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-7 transition-all duration-200 hover:border-[#2563EB]/45 hover:shadow-[0_14px_30px_-22px_rgba(11,31,75,0.16)]">
                    <div
                      className={
                        item.image
                          ? 'grid grid-cols-1 items-center gap-6 lg:grid-cols-12'
                          : ''
                      }
                    >
                      <div className={item.image ? 'lg:col-span-8 space-y-3' : 'space-y-3'}>
                        <p className="font-mono text-xs font-semibold text-[#2563EB]">
                          Stage {item.stage} · {item.grades}
                        </p>
                        <h3 className="type-h3 text-[#0B1F4B]">{item.title}</h3>
                        <p className="text-sm leading-relaxed text-[#64748B] max-w-2xl">
                          {item.summary}
                        </p>

                        <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
                          {item.examples.map((example) => (
                            <li
                              key={example}
                              className="inline-flex items-center gap-2 text-sm font-medium text-[#111827]"
                            >
                              <Check
                                className="h-4 w-4 shrink-0 text-[#2563EB]"
                                aria-hidden="true"
                              />
                              <span>{example}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {item.image && (
                        <div className="lg:col-span-4">
                          <MediaFrame
                            src={item.image}
                            alt={item.imageAlt ?? item.title}
                            fallbackTitle={item.title}
                            aspectClassName="aspect-[16/10]"
                          />
                        </div>
                      )}
                    </div>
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
