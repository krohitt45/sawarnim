import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { HOME_PROGRAM_CARDS } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';

export function ProgramsPreviewSection() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technology Programs"
            title="Explore the World of Technology."
            description="One learning journey. Multiple technologies. Endless possibilities."
            action={
              <Button to="/programs" variant="secondary" size="sm">
                <span>View All Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PROGRAM_CARDS.map((program) => {
            const Icon = getProgramIcon(program.icon);
            return (
              <StaggerItem key={program.id}>
                <Link
                  to={program.path}
                  className="group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-gradient-to-b hover:from-white hover:to-[#F3F7FF] hover:shadow-[0_18px_36px_-22px_rgba(37,99,235,0.35)]"
                >
                  <div className="space-y-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F7FF] text-[#2563EB] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#2563EB] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="space-y-2">
                      <h3 className="type-h4 text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                        {program.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#64748B]">
                        {program.description}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                    <span>Explore Program</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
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
