import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

export function DemoCtaSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal direction="up" distance={32} scaleFrom={0.95}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2563EB] via-[#4F46E5] to-[#7C3AED] px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16 text-white shadow-[0_24px_60px_-20px_rgba(37,99,235,0.45)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#06B6D4]/30 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-[#EC4899]/25 blur-3xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-3.5">
                <p className="type-label text-[#BAE6FD]">Free Interactive Demo</p>
                <h2 className="type-h2 text-white">
                  Ready to See How Swarnim Inotecs Turns Curiosity Into Real Skills?
                </h2>
                <p className="text-base leading-relaxed text-blue-50/90">
                  Book a complimentary demo session for students in Classes 6–12. Meet our mentors,
                  preview live projects, and discover the right starting track.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Button
                  to="/book-demo"
                  variant="secondary"
                  size="lg"
                  className="border-white bg-white text-[#2563EB] hover:bg-[#F5F9FF] hover:shadow-[0_12px_28px_-8px_rgba(255,255,255,0.45)]"
                >
                  <span>Book a Free Demo</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </Button>
                <Button to="/enroll" variant="dark-secondary" size="lg">
                  Enrollment Inquiry
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
