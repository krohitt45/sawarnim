import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

interface ProjectCTAProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function ProjectCTA({
  eyebrow = 'Start Building',
  headline = 'Your Idea Could Be the Next Project.',
  description = 'Start exploring technology and discover what you can build with the right guidance, tools and curiosity.',
  primaryLabel = 'Book a Free Demo',
  primaryTo = '/book-demo',
  secondaryLabel = 'Explore Programs',
  secondaryTo = '/programs',
}: ProjectCTAProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal direction="up" distance={32} scaleFrom={0.95}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
            {/* Subtle Radial Accent Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#06B6D4]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#EC4899]/25 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <p className="text-xs font-semibold tracking-wide text-[#93C5FD]">{eyebrow}</p>
                <h2
                  className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {headline}
                </h2>
                <p className="text-base leading-relaxed text-[#DBEAFE]/90">{description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Button
                  to={primaryTo}
                  size="lg"
                  className="bg-white text-[#0B1F4B] hover:bg-[#EFF6FF]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  to={secondaryTo}
                  variant="ghost"
                  size="lg"
                  className="border border-white/25 text-white hover:bg-white/10 hover:text-white"
                >
                  <span>{secondaryLabel}</span>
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
