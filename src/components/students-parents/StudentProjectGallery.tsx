import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { PROJECTS_CATALOG } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface StudentProjectGalleryProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  maxItems?: number;
}

export function StudentProjectGallery({
  eyebrow = 'What Can You Build?',
  title = 'Ideas Become Projects. Projects Become Experience.',
  description = 'See how sensors, controllers, motors, Python code, and web interfaces turn curiosity into working creations you can test and showcase.',
  maxItems,
}: StudentProjectGalleryProps) {
  const projects = typeof maxItems === 'number' ? PROJECTS_CATALOG.slice(0, maxItems) : PROJECTS_CATALOG;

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
                <span>Explore All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#2563EB]">{project.categoryLabel}</p>
                    <h3 className="font-display text-lg font-bold text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                      <Link to={project.route}>{project.name}</Link>
                    </h3>
                    <p className="text-xs leading-relaxed text-[#475569]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="border-t border-[#F1F5F9] pt-3.5">
                    <Link
                      to={project.route}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal>
          <div
            role="note"
            className="flex items-start gap-3 rounded-2xl border border-[#F59E0B]/40 bg-[#FFFBEB] p-4 text-xs text-[#78350F] sm:text-sm"
          >
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <span className="font-semibold text-[#92400E]">Educational Prototypes:</span> All
              projects shown are designed for supervised learning and experimentation. Sensor builds
              such as the Fire Detection prototype are educational demonstrations only and not
              certified safety devices.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
