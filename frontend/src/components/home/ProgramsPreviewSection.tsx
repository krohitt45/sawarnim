import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { HOME_PROGRAM_CARDS } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';
import { getProgramAccent } from '../../lib/themeAccents';

export function ProgramsPreviewSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#E2E8F0] bg-gradient-to-br from-[#F8F5FF] via-[#F5F9FF] to-[#F0FDFF] py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-72 w-72 rounded-full bg-[#7C3AED]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#06B6D4]/10 blur-3xl"
      />
      <Container className="relative">
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Technology Programs"
            title="Explore the World of Technology."
            description="One learning journey. Multiple technologies. Endless possibilities."
            action={
              <Button to="/programs" variant="secondary" size="sm">
                <span>View All Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PROGRAM_CARDS.map((program) => {
            const Icon = getProgramIcon(program.icon);
            const style = getProgramAccent(program.id);
            return (
              <StaggerItem key={program.id}>
                <Link
                  to={program.path}
                  className={`group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverGradient} ${style.hoverShadow}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-4 pt-0.5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} transition-all duration-250 group-hover:rotate-3 ${style.iconHoverBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="space-y-2">
                      <h3 className="type-h4 text-[#0F172A] transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {program.description}
                      </p>
                    </div>
                  </div>

                  <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}>
                    <span>Explore Program</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal className="mt-10 flex justify-center">
          <Button to="/programs" size="md">
            <span>View All Programs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
