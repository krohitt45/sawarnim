import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

interface StudentCTAProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  variant?: 'navy' | 'soft';
}

export function StudentCTA({
  eyebrow = 'Swarnim Inotecs · Start Exploring',
  headline = 'Your Technology Journey Starts With Curiosity.',
  description = 'Explore our practical technology programs or request a free demo to experience how hands-on learning feels.',
  primaryLabel = 'Explore Programs',
  primaryTo = '/programs',
  secondaryLabel = 'Book a Free Demo',
  secondaryTo = '/book-demo',
  variant = 'navy',
}: StudentCTAProps) {
  const isSoft = variant === 'soft';

  return (
    <section className={isSoft ? 'bg-[#F8FBFF] py-14 sm:py-16' : 'bg-white py-16 sm:py-20 lg:py-24'}>
      <Container>
        <Reveal>
          <div
            className={
              isSoft
                ? 'rounded-3xl border border-[#06B6D4]/25 bg-gradient-to-br from-[#F0FDFF] via-white to-[#F5F9FF] px-6 py-10 sm:px-10 sm:py-12 lg:px-14'
                : 'relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] px-6 py-12 text-white sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]'
            }
          >
            {!isSoft && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#06B6D4]/30 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 left-12 h-64 w-64 rounded-full bg-[#EC4899]/25 blur-3xl"
                />
              </>
            )}

            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3.5">
                <p
                  className={
                    isSoft
                      ? 'text-xs font-semibold tracking-wide text-[#2563EB]'
                      : 'text-xs font-semibold tracking-wide text-[#93C5FD]'
                  }
                >
                  {eyebrow}
                </p>
                <h2
                  className={
                    isSoft
                      ? 'font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl'
                      : 'font-display text-3xl font-bold tracking-tight text-white sm:text-4xl'
                  }
                  style={{ textWrap: 'balance' }}
                >
                  {headline}
                </h2>
                <p
                  className={
                    isSoft
                      ? 'text-base leading-relaxed text-[#475569]'
                      : 'text-base leading-relaxed text-[#DBEAFE]/90 sm:text-lg'
                  }
                >
                  {description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Button
                  to={primaryTo}
                  size="lg"
                  className={isSoft ? undefined : 'bg-white text-[#0B1F4B] hover:bg-[#EFF6FF]'}
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>

                {secondaryLabel && secondaryTo && (
                  <Button
                    to={secondaryTo}
                    variant={isSoft ? 'secondary' : 'ghost'}
                    size="lg"
                    className={
                      isSoft
                        ? undefined
                        : 'border border-white/25 text-white hover:bg-white/10 hover:text-white'
                    }
                  >
                    <span>{secondaryLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
