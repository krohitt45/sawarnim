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
          {projects.map((project) => (
            <StaggerItem key={project.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-[0_20px_42px_-28px_rgba(11,31,75,0.24)]">
                <div className="p-3 pb-0">
                  <Link to={project.route} className="block overflow-hidden rounded-xl">
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.name}
                      aspectClassName="aspect-[4/3]"
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#2563EB]">{project.category}</p>
                    <h3 className="font-display text-xl font-bold text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                      <Link to={project.route}>{project.name}</Link>
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{project.description}</p>
                    {project.safetyDisclaimer && (
                      <p className="pt-1 text-xs font-medium text-[#92400E]">
                        Note: {project.safetyDisclaimer}
                      </p>
                    )}
                  </div>

                  <div className="border-t border-[#F1F5F9] pt-4">
                    <Link
                      to={project.route}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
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
