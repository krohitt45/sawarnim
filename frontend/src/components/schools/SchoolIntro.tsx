import { CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';

const INTRO_POINTS = [
  'Moves beyond passive device usage toward hands-on system understanding',
  'Connects software logic with physical electronics, sensors, and robotics',
  'Encourages structured experimentation, critical reasoning, and creative prototyping',
];

export function SchoolIntro() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy */}
            <div className="space-y-5 lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#059669]">
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#10B981] to-[#06B6D4]" aria-hidden="true" />
                Practical STEM Perspective
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Technology Education Beyond Traditional Classrooms.
              </h2>
              <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
                Students interact with smartphones, web applications, and automated systems every
                day—yet rarely get the opportunity to understand how those systems are designed,
                wired, and programmed.
              </p>
              <p className="text-base leading-relaxed text-[#475569]">
                Swarnim Inotecs is a practical technology learning initiative created to help school
                students in Classes 6–12 explore technology actively, turning classroom curiosity
                into confident creation and real-world problem solving.
              </p>

              <ul className="space-y-2.5 border-t border-[#E2E8F0] pt-5">
                {INTRO_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Classroom Visual */}
            <div className="lg:col-span-6">
              <div className="group rounded-3xl border border-[#10B981]/25 bg-gradient-to-br from-[#F0FDF4] via-white to-[#F0FDFF] p-3 sm:p-4 shadow-[0_20px_45px_-24px_rgba(16,185,129,0.25)]">
                <MediaFrame
                  src="/src/assets/images/schools_stem_studio_1795880514165.jpg"
                  alt="Modern school STEM learning studio with collaborative tables, laptops, and electronics modules"
                  fallbackTitle="Practical School Technology Learning"
                  aspectClassName="aspect-[16/10]"
                  className="rounded-2xl"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0B1F4B]">
                    Swarnim Inotecs · Practical Learning Focus
                  </span>
                  <span>Classes 6–12 · Hands-On Exploration</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
