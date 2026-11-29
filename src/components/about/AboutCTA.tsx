import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

export function AboutCTA() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F4B] px-8 py-14 text-white sm:px-14 sm:py-20 lg:px-20 lg:py-24 shadow-2xl">
            {/* Glowing Abstract Gradient Spheres */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[#2563EB]/40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-8 h-80 w-80 rounded-full bg-[#60A5FA]/25 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-5">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#93C5FD]">
                  Swarnim Inotecs · Don&apos;t Just Learn Technology. Build It.
                </p>

                <h2
                  className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  The Future Doesn&apos;t Build Itself.
                </h2>

                <p className="text-lg leading-relaxed text-[#DBEAFE]/95 sm:text-xl">
                  Let&apos;s inspire curiosity, encourage creativity and build the next generation of
                  technology creators.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Button
                  to="/programs"
                  size="lg"
                  className="bg-white text-[#0B1F4B] hover:bg-[#EFF6FF] shadow-lg font-bold"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to="/learning-journey"
                  variant="ghost"
                  size="lg"
                  className="border border-white/30 text-white hover:bg-white/10 hover:text-white font-semibold"
                >
                  <span>Start Learning Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
