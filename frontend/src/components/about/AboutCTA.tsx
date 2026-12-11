import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

export function AboutCTA() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container>
        <Reveal direction="up" distance={32} scaleFrom={0.95}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] px-8 py-14 text-white sm:px-14 sm:py-20 lg:px-20 lg:py-24 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
            {/* Glowing Abstract Gradient Spheres */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[#06B6D4]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-8 h-80 w-80 rounded-full bg-[#EC4899]/25 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-5">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#BAE6FD]">
                  Swarnim Inotecs · Don&apos;t Just Learn Technology. Build It.
                </p>

                <h2
                  className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  The Future Doesn&apos;t Build Itself.
                </h2>

                <p className="text-lg leading-relaxed text-blue-50/90 sm:text-xl">
                  Let&apos;s inspire curiosity, encourage creativity and build the next generation of
                  technology creators.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Button
                  to="/programs"
                  variant="secondary"
                  size="lg"
                  className="border-white bg-white text-[#2563EB] hover:bg-[#F5F9FF] shadow-lg font-bold"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </Button>
                <Button
                  to="/learning-journey"
                  variant="dark-secondary"
                  size="lg"
                  className="font-semibold"
                >
                  <span>Start Learning Journey</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
