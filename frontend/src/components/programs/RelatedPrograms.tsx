import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROGRAMS_DATA } from '../../data/programs';
import { getProgramIcon } from '../../lib/icons';
import { getProgramAccent } from '../../lib/themeAccents';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Badge } from '../ui/Badge';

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
            const style = getProgramAccent(program.slug);
            return (
              <StaggerItem key={program.slug}>
                <Link
                  to={program.path}
                  className={`group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-4 pt-0.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} transition-all duration-250 ${style.iconHoverBg}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge tone={style.badgeTone}>{program.gradeRange}</Badge>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="type-h4 text-[#0F172A] transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">{program.tagline}</p>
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
      </Container>
    </section>
  );
}
