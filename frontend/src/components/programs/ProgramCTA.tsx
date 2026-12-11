import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

interface ProgramCTAProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
}

export function ProgramCTA({
  eyebrow = 'Start Building',
  headline = 'Ready to Start Building?',
  description = 'Book a free demo session to experience Swarnim Inotecs with a mentor, explore sample projects, and choose the right track for Classes 6–12.',
}: ProgramCTAProps) {
  return (
    <section className="bg-white pb-16 sm:pb-20 lg:pb-24">
      <Container>
        <Reveal direction="up" distance={32} scaleFrom={0.95}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] px-6 py-12 text-white sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#06B6D4]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#EC4899]/25 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3">
                <p className="type-label text-[#BAE6FD]">{eyebrow}</p>
                <h2 className="type-h2 text-white">{headline}</h2>
                <p className="text-base leading-relaxed text-blue-50/90">{description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Button
                  to="/book-demo"
                  variant="secondary"
                  size="lg"
                  className="border-white bg-white text-[#2563EB] hover:bg-[#F5F9FF]"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </Button>
                <Button to="/enroll" variant="dark-secondary" size="lg">
                  Submit an Inquiry
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
