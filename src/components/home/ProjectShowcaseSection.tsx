import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { PROJECT_PREVIEWS } from '../../data/projects';

export function ProjectShowcaseSection() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Project Showcase"
            title="Ideas Become Reality."
            description="Students learn by creating. Every project helps turn curiosity into practical understanding."
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>Explore All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_PREVIEWS.map((project) => (
            <StaggerItem key={project.id}>
              <Link
                to="/projects"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-[0_18px_36px_-22px_rgba(11,31,75,0.22)]"
              >
                <div className="p-3 pb-0">
                  <div className="overflow-hidden rounded-xl">
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      fallbackTitle={project.title}
                      aspectClassName="aspect-[4/3]"
                      className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 p-5">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#64748B]">
                      <span className="font-semibold text-[#2563EB]">{project.domain}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span>{project.gradeLevel}</span>
                    </p>
                    <h3 className="type-h4 text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#64748B]">{project.summary}</p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                    <span>View Project</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
