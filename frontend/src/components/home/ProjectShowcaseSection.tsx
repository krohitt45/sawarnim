import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { PROJECT_PREVIEWS } from '../../data/projects';
import { getProjectAccent } from '../../lib/themeAccents';

export function ProjectShowcaseSection() {
  return (
    <section className="relative overflow-hidden border-y border-[#E2E8F0] bg-gradient-to-br from-[#F5F9FF] via-[#FFF7ED]/45 to-[#F8F5FF] py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Project Showcase"
            title="Ideas Become Reality."
            description="Students learn by creating. Every project helps turn curiosity into practical understanding."
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>Explore All Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_PREVIEWS.map((project) => {
            const style = getProjectAccent(project.domain);
            return (
              <StaggerItem key={project.id}>
                <Link
                  to="/projects"
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="p-3 pt-4 pb-0">
                    <div className="relative overflow-hidden rounded-xl">
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        fallbackTitle={project.title}
                        aspectClassName="aspect-[4/3]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge tone={style.badgeTone}>{project.domain}</Badge>
                        <span className="text-xs font-medium text-[#64748B]">
                          {project.gradeLevel}
                        </span>
                      </div>
                      <h3 className="type-h4 text-[#0F172A] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#64748B]">{project.summary}</p>
                    </div>

                    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}>
                      <span>View Project</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
