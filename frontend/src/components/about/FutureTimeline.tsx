import { Compass, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const FUTURE_DIRECTIONS = [
  {
    step: '01',
    title: 'Expand Technology Learning Opportunities',
    detail:
      'Broadening pathways across emerging domains like computer science, advanced IoT, and intelligent systems for wider student cohorts.',
  },
  {
    step: '02',
    title: 'Encourage Practical Project Experiences',
    detail:
      'Growing an open repository of real-world capstone projects, sensor experiments, and maker kits that students can build and test at their own pace.',
  },
  {
    step: '03',
    title: 'Explore Robotics and Innovation',
    detail:
      'Deepening autonomous robotics challenges, sensor-fusion rover tracks, and physical computing frameworks that challenge creative problem solving.',
  },
  {
    step: '04',
    title: 'Build Educational Collaborations',
    detail:
      'Partnering with forward-thinking schools and educators to establish hands-on innovation labs and experiential technology workshops.',
  },
  {
    step: '05',
    title: 'Inspire More Young Creators',
    detail:
      'Fostering an inclusive, supportive builder culture where curious learners across regions gain the confidence to shape the future.',
  },
];

export function FutureTimeline() {
  return (
    <section className="border-t border-[#E5E7EB] bg-gradient-to-b from-[#F8FBFF] to-white py-20 sm:py-24 lg:py-28">
      <Container className="space-y-14">
        {/* Editorial Heading */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE8FF] bg-white px-3.5 py-1.5 shadow-xs">
              <Compass className="h-3.5 w-3.5 text-[#2563EB]" />
              <span className="text-xs font-semibold text-[#2563EB] uppercase tracking-wider">
                Future Ambitions &amp; Direction
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              The Journey Has Just Begun.
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              We look ahead with long-term commitment. These milestones represent our guiding aspirations
              as we work to nurture an enduring, accessible ecosystem for tomorrow’s creators.
            </p>
          </Reveal>
        </div>

        {/* Animated Visual Timeline */}
        <div className="relative">
          {/* Vertical/Horizontal Guide Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-6 bottom-6 hidden w-0.5 bg-gradient-to-b from-[#2563EB] via-[#93C5FD] to-[#DCE8FF] md:left-1/2 md:-translate-x-1/2 md:block"
          />

          <div className="space-y-6 md:space-y-10">
            {FUTURE_DIRECTIONS.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <Reveal key={item.step} delay={index * 0.08}>
                  <div className="relative flex flex-col md:flex-row md:items-center">
                    {/* Left Side Content or Spacer */}
                    <div className={`md:w-1/2 ${isEven ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'}`}>
                      <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-md">
                        <span className="font-mono text-xs font-bold text-[#2563EB]">
                          Ambition {item.step}
                        </span>
                        <h3 className="mt-1 font-display text-lg font-bold text-[#0B1F4B]">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                          {item.detail}
                        </p>
                      </div>
                    </div>

                    {/* Timeline Node Center Pin */}
                    <div className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#2563EB] text-white shadow-md md:flex md:z-10 md:order-1 md:self-center">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>

                    {/* Right Side Spacer */}
                    <div className={`hidden md:block md:w-1/2 ${isEven ? 'md:order-2' : ''}`} />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
