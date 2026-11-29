import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS_DATA } from '../../data/programs';
import { getProgramIcon } from '../../lib/icons';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface RelatedProgramsProps {
  relatedSlugs: string[];
}

export function RelatedPrograms({ relatedSlugs }: RelatedProgramsProps) {
  const related = relatedSlugs
    .map((slug) => PROGRAMS_DATA.find((item) => item.slug === slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, 3);

  if (related.length === 0) return null;

  return (
    <section className="bg-white py-16 sm:py-20">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Connected Tracks"
            title="Related Programs to Explore Next"
            description="Swarnim Inotecs programs reinforce each other—connect software, hardware, and intelligent systems across your journey."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {related.map((program) => {
            const Icon = getProgramIcon(program.icon);
            return (
              <StaggerItem key={program.slug}>
                <Link
                  to={program.path}
                  className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-gradient-to-b hover:from-white hover:to-[#F3F7FF] hover:shadow-[0_16px_34px_-22px_rgba(37,99,235,0.3)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3F7FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-[#64748B]">
                        {program.gradeRange}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="type-h4 text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                        {program.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#64748B]">{program.tagline}</p>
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
      </Container>
    </section>
  );
}
