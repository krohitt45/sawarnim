import { Cpu, Layers, Users, Wrench, Bot } from 'lucide-react';
import { ROBOTICS_LAB_ENVIRONMENT } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';

const ENV_ICONS = [Users, Cpu, Bot, Wrench, Layers];

export function RoboticsLabVisual() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Proposed Studio Concept"
            title="A Possible Lab Learning Environment."
            description="Rather than a fixed one-size-fits-all inventory, our Robotics & Innovation Lab concept adapts to your institution’s space, student groups, and educational goals."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Architectural Lab Concept Image */}
          <Reveal className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-4 sm:p-5">
              <MediaFrame
                src="/src/assets/images/schools_robotics_lab_concept_1795889813761.jpg"
                alt="Conceptual architectural design of a modern school robotics and electronics innovation studio with sunlit collaborative workbenches"
                fallbackTitle="Robotics & Innovation Lab Concept"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[360px]"
                className="rounded-2xl"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-3.5 text-xs text-[#64748B]">
                <span className="font-semibold text-[#0B1F4B]">
                  Conceptual Learning Space Visualization
                </span>
                <span>Discussed &amp; tailored per institution</span>
              </div>
            </div>
          </Reveal>

          {/* 5 Environment Elements */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-3">
              {ROBOTICS_LAB_ENVIRONMENT.map((zone, index) => {
                const Icon = ENV_ICONS[index] ?? Cpu;
                return (
                  <div
                    key={zone.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#DCE8FF] bg-white p-4 transition-colors hover:border-[#2563EB]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm font-bold text-[#0B1F4B]">
                        {zone.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#475569]">{zone.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
