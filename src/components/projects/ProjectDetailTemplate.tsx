import type { ProjectDetailData } from '../../data/projectsShowcase';
import { PageLayout } from '../layout/PageLayout';
import { ProjectDetailHero } from './ProjectDetailHero';
import { ProjectOverview } from './ProjectOverview';
import { HowItWorks } from './HowItWorks';
import { ComponentsList } from './ComponentsList';
import { BuildProcess } from './BuildProcess';
import { ProjectLearningOutcomes } from './ProjectLearningOutcomes';
import { RelatedProjects } from './RelatedProjects';
import { ProjectFAQ } from './ProjectFAQ';
import { ProjectCTA } from './ProjectCTA';

interface ProjectDetailTemplateProps {
  project: ProjectDetailData;
}

export function ProjectDetailTemplate({ project }: ProjectDetailTemplateProps) {
  return (
    <PageLayout title={project.seoTitle} description={project.seoDescription}>
      <article>
        <ProjectDetailHero project={project} />
        <ProjectOverview project={project} />
        <HowItWorks project={project} />
        <ComponentsList project={project} />
        <BuildProcess project={project} />
        <ProjectLearningOutcomes project={project} />
        <RelatedProjects project={project} />
        <ProjectFAQ projectName={project.shortName} faqs={project.faqs} />
        <ProjectCTA
          eyebrow="Ready to Build?"
          headline={`Start Your Own ${project.shortName} Journey.`}
          description="Explore how Swarnim Inotecs helps students in Classes 6–12 move from curiosity to hands-on technology projects."
          primaryLabel="Book a Free Demo"
          primaryTo="/enroll"
          secondaryLabel="Explore Programs"
          secondaryTo="/programs"
        />
      </article>
    </PageLayout>
  );
}
