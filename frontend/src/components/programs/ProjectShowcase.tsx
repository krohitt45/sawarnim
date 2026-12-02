import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Badge } from '../ui/Badge';
import { getProjectAccent } from '../../lib/themeAccents';
import { cn } from '../../lib/cn';

function resolveProjectDetailRoute(title: string): string {
  const normalized = title.toLowerCase();
  if (normalized.includes('rain')) return '/projects/rain-detection';
  if (normalized.includes('fire') || normalized.includes('flame')) return '/projects/fire-detection';
  if (normalized.includes('irrigation') || normalized.includes('soil'))
    return '/projects/smart-irrigation';
  if (normalized.includes('obstacle')) return '/projects/obstacle-avoiding-robot';
  if (normalized.includes('robot car') || normalized.includes('rover')) return '/projects/robot-car';
  if (normalized.includes('smart home') || normalized.includes('home automation'))
    return '/projects/smart-home';
  if (
    normalized.includes('python') ||
    normalized.includes('quiz') ||
    normalized.includes('calculator')
  ) {
    return '/projects/python-projects';
  }
  if (
    normalized.includes('web') ||
    normalized.includes('portfolio') ||
    normalized.includes('landing')
  ) {
    return '/projects/web-projects';
  }
  return '/projects';
}

interface ProjectShowcaseProps {
  program: ProgramDetailData;
}

export function ProjectShowcase({ program }: ProjectShowcaseProps) {
  const hasAnyImages = program.projects.some((project) => Boolean(project.image));

  return (
    <section className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Hands-On Creation"
            title={program.projectsHeading ?? 'Projects Students Explore'}
            description={
              program.projectsDescription ??
              'Practical builds reinforce every concept so students experience engineering firsthand.'
            }
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        {program.projectCategories && program.projectCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-[#DCE8FF] py-3.5 text-xs font-semibold text-[#64748B]">
            <span className="text-[#0B1F4B]">Project Domains:</span>
            {program.projectCategories.map((cat, idx) => (
              <span key={cat} className="inline-flex items-center gap-3">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                )}
                <span className="text-[#2563EB]">{cat}</span>
              </span>
            ))}
          </div>
        )}

        <StaggerContainer
          className={cn(
            'grid grid-cols-1 gap-6',
            program.projects.length === 3
              ? 'md:grid-cols-3'
              : program.projects.length >= 6
                ? 'sm:grid-cols-2 lg:grid-cols-3'
                : 'sm:grid-cols-2',
          )}
        >
          {program.projects.map((project, index) => {
            const targetRoute = resolveProjectDetailRoute(project.title);
            const style = getProjectAccent(project.category);
            return (
              <StaggerItem key={project.title}>
                <Link
                  to={targetRoute}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  {project.image ? (
                    <div className="p-3 pt-4 pb-0">
                      <div className="overflow-hidden rounded-xl">
                        <MediaFrame
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fallbackTitle={project.title}
                          aspectClassName="aspect-[16/10]"
                        />
                      </div>
                    </div>
                  ) : hasAnyImages ? (
                    <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white/60 px-6 py-4 pt-5">
                      <span className={`font-mono text-xs font-bold ${style.textAccent}`}>
                        Build 0{index + 1}
                      </span>
                      <Layers className="h-4 w-4 text-[#94A3B8]" aria-hidden="true" />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="space-y-2.5">
                      <Badge tone={style.badgeTone}>{project.category}</Badge>
                      <h3 className="type-h4 text-[#0F172A] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">
                        {project.description}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${style.textAccent}`}>
                      <span>Explore Project</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Conversion CTA Strip (After Projects Section) */}
        <Reveal>
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCE8FF] bg-white p-6 sm:p-7 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-1">
              <h3 className="type-h4 text-[#0B1F4B]">
                Experience our project-based teaching approach live
              </h3>
              <p className="text-sm text-[#64748B]">
                Book a free demo session to see sample builds and talk with a Swarnim Inotecs mentor.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/enroll" size="md">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/programs" variant="secondary" size="md">
                Explore Other Programs
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
