import { Target, Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';

export function MissionVision() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-20 sm:py-24 lg:py-28">
      <Container className="space-y-12">
        {/* SECTION 7: OUR MISSION (Premium Editorial Layout) */}
        <Reveal>
          <div className="rounded-3xl border border-[#DCE8FF] bg-white p-8 sm:p-10 lg:p-14 shadow-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  <Target className="h-3.5 w-3.5" />
                  <span>Our Mission</span>
                </div>

                <h2
                  className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  Making Technology Education More Practical, Creative and Meaningful.
                </h2>

                <div className="rounded-2xl border-l-4 border-[#2563EB] bg-[#F8FBFF] p-4 sm:p-5">
                  <p className="text-base font-medium leading-relaxed text-[#0B1F4B] sm:text-lg">
                    To inspire school students to explore technology through practical learning,
                    programming, experimentation, innovation and real-world project building.
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#64748B]">
                  We replace passive slide-deck lecturing with active builder studios where every student
                  develops durable computational thinking, circuit fluency, and tangible engineering confidence.
                </p>
              </div>

              {/* Editorial 4-Pillar Strip */}
              <div className="lg:col-span-4">
                <div className="space-y-3 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-5 sm:p-6">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                    Mission Pillars
                  </p>
                  <ul className="space-y-2.5 text-xs font-semibold text-[#0B1F4B]">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                      <span>Accessible across Classes 6–12</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                      <span>Hands-on prototype engineering</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                      <span>Creative algorithmic exploration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                      <span>Authentic real-world impact</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* SECTION 8: OUR VISION (Futuristic Visual & Possibilities) */}
        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B1F4B] via-[#102A6B] to-[#1D4ED8] p-8 text-white sm:p-10 lg:p-14 shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#60A5FA]/20 blur-3xl"
            />

            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-5 lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#93C5FD] backdrop-blur-sm">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Our Vision</span>
                </div>

                <h2
                  className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
                  style={{ textWrap: 'balance' }}
                >
                  Empowering the Next Generation of Technology Creators.
                </h2>

                <div className="rounded-2xl border-l-4 border-[#60A5FA] bg-white/10 p-4 sm:p-5 backdrop-blur-xs">
                  <p className="text-base font-medium leading-relaxed text-[#DBEAFE] sm:text-lg">
                    To help develop a generation of students who understand technology, think
                    creatively, solve problems and confidently explore the future of innovation.
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#BFDBFE]">
                  We envision a future where young minds don’t merely navigate apps designed by others,
                  but possess the mindset, skills, and imagination to architect the solutions our world needs.
                </p>
              </div>

              {/* Futuristic visual representing possibilities and growth */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2.5 shadow-2xl backdrop-blur-sm">
                  <MediaFrame
                    src="/src/assets/images/about_future_ecosystem_1795889144063.jpg"
                    alt="Futuristic student innovation studio with robotics, intelligent sensors, and collaborative design"
                    fallbackTitle="Future Innovation Ecosystem"
                    aspectClassName="aspect-[16/10]"
                    className="rounded-xl border-0"
                  />
                  <div className="mt-3 flex items-center justify-between px-2 text-[11px] font-mono text-[#BFDBFE]">
                    <span>Possibilities &amp; Growth</span>
                    <span className="flex items-center gap-1">
                      <Sparkles className="h-3 w-3 text-[#60A5FA]" /> Future Ready
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
