import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { TECH_PROGRESSION_TRACKS } from '../../data/learningJourney';
import { getProgramIcon } from '../../lib/icons';

export function TechnologyProgression() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Technology Depth Over Time"
            title="Technologies Grow With You."
            description="Instead of teaching isolated one-off topics, Swarnim Inotecs revisits core technologies at deeper engineering levels as students advance."
          />
        </Reveal>

        <StaggerContainer className="space-y-4">
          {TECH_PROGRESSION_TRACKS.map((track) => {
            const Icon = getProgramIcon(track.icon);
            return (
              <StaggerItem key={track.id}>
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 transition-all duration-200 hover:border-[#2563EB]/45 hover:shadow-[0_14px_30px_-22px_rgba(11,31,75,0.16)]">
                  <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                    {/* Track Identity */}
                    <div className="flex items-center justify-between gap-4 lg:col-span-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="type-h4 text-[#0B1F4B]">{track.name}</h3>
                          <Link
                            to={track.programPath}
                            className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            <span>Open track</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* 3 Visual Progression Tiers */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-8">
                      {track.stages.map((stage) => (
                        <div
                          key={`${track.id}-${stage.grades}`}
                          className="rounded-xl border border-[#F1F5F9] bg-[#F8FAFF] p-4 space-y-2.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                              {stage.grades}
                            </span>
                            {/* Discrete visual depth step bars (no fake percentages) */}
                            <div className="flex items-center gap-1" aria-hidden="true">
                              {[1, 2, 3].map((step) => (
                                <span
                                  key={step}
                                  className={`h-1.5 w-3.5 rounded-full ${
                                    step <= stage.level ? 'bg-[#2563EB]' : 'bg-[#DBEAFE]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="font-display text-sm font-bold text-[#0B1F4B]">
                            {stage.label}
                          </p>
                        </div>
                      ))}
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
