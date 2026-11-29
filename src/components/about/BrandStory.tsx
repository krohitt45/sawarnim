import { CheckCircle2, Sparkles, Terminal, Cpu } from 'lucide-react';
import { Container } from '../ui/Container';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';

export function BrandStory() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Storytelling Text */}
          <div className="space-y-6 lg:col-span-6">
            <Reveal>
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#2563EB] uppercase">
                  Our Story &amp; Origins
                </p>
                <h2
                  className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14]"
                  style={{ textWrap: 'balance' }}
                >
                  An Idea to Make Technology Learning More Practical.
                </h2>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="space-y-4 text-base leading-relaxed text-[#475569] sm:text-lg sm:leading-relaxed">
                <p>
                  Technology has evolved at blinding speed, yet conventional education has often
                  kept students in the passenger seat — memorizing definitions, reading theoretical
                  slides, and interacting solely as passive consumers of screens.
                </p>
                <p>
                  <strong className="font-semibold text-[#0B1F4B]">Swarnim Inotecs</strong> was
                  founded on a clear realization: <span className="text-[#2563EB] font-medium">true technology understanding begins when students take things apart and build them back together.</span>
                </p>
                <p>
                  We believe learning technology should go beyond theory and passive consumption.
                  Students should explore concepts, experiment with ideas, solve problems and build
                  practical projects that function in the real world.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-3.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB] mt-0.5" />
                  <span className="text-xs font-medium text-[#0B1F4B]">
                    Active creation, never rote copying
                  </span>
                </div>
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-3.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB] mt-0.5" />
                  <span className="text-xs font-medium text-[#0B1F4B]">
                    Real hardware &amp; software synergy
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Immersive Technology Illustration */}
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F0F6FF] p-3 sm:p-5 shadow-[0_24px_55px_-30px_rgba(11,31,75,0.25)]">
                <MediaFrame
                  src="/src/assets/images/about_hero_innovator_1795889141639.jpg"
                  alt="Student innovator working in a modern robotics and electronics makerspace studio"
                  fallbackTitle="Swarnim Inotecs Practical Studio"
                  aspectClassName="aspect-[4/3]"
                  className="rounded-2xl"
                  priority
                />

                {/* Floating Builder Metric Cards */}
                <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                    <p className="font-mono text-xs font-bold text-[#2563EB]">100%</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#0B1F4B]">Hands-On</p>
                  </div>
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                    <p className="font-mono text-xs font-bold text-[#2563EB]">Classes 6–12</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#0B1F4B]">Graded Depth</p>
                  </div>
                  <div className="rounded-xl border border-[#E5E7EB] bg-white p-3">
                    <p className="font-mono text-xs font-bold text-[#2563EB]">Real Builds</p>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#0B1F4B]">Prototypes</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
