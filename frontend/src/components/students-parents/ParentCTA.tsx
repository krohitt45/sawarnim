import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

interface ParentCTAProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  showThirdCta?: boolean;
}

export function ParentCTA({
  eyebrow = 'Swarnim Inotecs · For Families',
  headline = 'Give Curiosity the Opportunity to Grow.',
  description = 'Explore our learning programs, request a free introductory demo, or submit an enrollment inquiry whenever your family is ready.',
  showThirdCta = true,
}: ParentCTAProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-[#0B1F4B] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#2563EB]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#3B82F6]/20 blur-3xl"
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
                <p className="text-base leading-relaxed text-[#DBEAFE]/90 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button
                  to="/book-demo"
                  size="lg"
                  className="bg-white text-[#0B1F4B] hover:bg-[#EFF6FF]"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                <Button
                  to="/programs"
                  variant="ghost"
                  size="lg"
                  className="border border-white/25 text-white hover:bg-white/10 hover:text-white"
                >
                  <span>Explore Programs</span>
                </Button>

                {showThirdCta && (
                  <Button
                    to="/enroll"
                    variant="ghost"
                    size="lg"
                    className="border border-white/25 text-white hover:bg-white/10 hover:text-white"
                  >
                    <span>Enrollment Inquiry</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
