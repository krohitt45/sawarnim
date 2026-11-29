import { ArrowRight } from 'lucide-react';
import { PROJECT_BY_SLUG, type ProjectDetailData } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { ProjectCard } from './ProjectCard';

interface RelatedProjectsProps {
  project: ProjectDetailData;
}

export function RelatedProjects({ project }: RelatedProjectsProps) {
  const relatedProjects = project.relatedProjectSlugs
    .map((slug) => PROJECT_BY_SLUG[slug])
    .filter((item): item is ProjectDetailData => Boolean(item))
    .slice(0, 3);

  if (relatedProjects.length === 0) return null;

  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Keep Exploring"
            title="Related Projects."
            description="Continue building across connected hardware, robotics, IoT, and software concepts."
            action={
              <Button to="/projects" variant="secondary" size="sm">
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedProjects.map((related) => (
            <StaggerItem key={related.slug}>
              <ProjectCard project={related} layout="compact" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
