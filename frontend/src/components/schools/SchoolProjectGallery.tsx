import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import {
  SCHOOL_PROJECT_CARDS,
  type SchoolProjectPreviewItem,
} from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { Badge } from '../ui/Badge';
import { getProjectAccent } from '../../lib/themeAccents';

interface SchoolProjectGalleryProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  projects?: SchoolProjectPreviewItem[];
}

export function SchoolProjectGallery({
  eyebrow = 'What Students Can Build',
  title = 'From Classroom Concepts to Real-World Creations.',
  description = 'Practical prototypes help students see how sensors, controllers, motors, and code operate together outside textbooks.',
  projects = SCHOOL_PROJECT_CARDS,
}: SchoolProjectGalleryProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>View Full Project Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const style = getProjectAccent(project.category);
            return (
              <StaggerItem key={project.slug}>
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="p-3 pt-4 pb-0">
                    <Link to={project.route} className="block overflow-hidden rounded-xl">
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.name}
                        aspectClassName="aspect-[4/3]"
                      />
                    </Link>
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                    <div className="space-y-2.5">
                      <Badge tone={style.badgeTone}>{project.category}</Badge>
                      <h3 className="font-display text-xl font-bold text-[#0F172A] transition-colors">
                        <Link to={project.route}>{project.name}</Link>
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">{project.description}</p>
                      {project.safetyDisclaimer && (
                        <p className="pt-1 text-xs font-medium text-[#92400E]">
                          Note: {project.safetyDisclaimer}
                        </p>
                      )}
                    </div>

                    <div className="border-t border-[#E2E8F0] pt-4">
                      <Link
                        to={project.route}
                        className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}
                      >
                        <span>Explore Project</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Clear Educational Prototype & Fire Detection Safety Notice */}
        <Reveal>
          <div
            role="note"
            className="flex items-start gap-3.5 rounded-2xl border border-[#F59E0B]/40 bg-[#FFFBEB] p-5 text-sm text-[#78350F]"
          >
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0 text-[#B45309]"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <span className="font-semibold text-[#92400E]">Educational Prototypes Notice:</span>{' '}
              All student builds showcased above are designed strictly for supervised educational
              learning and classroom exploration. Sensor prototypes such as the Fire Detection
              Prototype are not certified safety devices and must never replace professional fire
              detection or alarm equipment.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
