import { PageLayout } from '../../components/layout/PageLayout';
import { ProgramHero } from '../../components/programs/ProgramHero';
import { ProgramOverview } from '../../components/programs/ProgramOverview';
import { SkillsGrid } from '../../components/programs/SkillsGrid';
import { LearningModules } from '../../components/programs/LearningModules';
import { ProjectShowcase } from '../../components/programs/ProjectShowcase';
import { ProgramOutcomes } from '../../components/programs/ProgramOutcomes';
import { FAQSection } from '../../components/programs/FAQSection';
import { RelatedPrograms } from '../../components/programs/RelatedPrograms';
import { ProgramCTA } from '../../components/programs/ProgramCTA';
import type { ProgramDetailData } from '../../types';

interface ProgramDetailTemplateProps {
  program: ProgramDetailData;
}

export function ProgramDetailTemplate({ program }: ProgramDetailTemplateProps) {
  return (
    <PageLayout title={program.seoTitle} description={program.seoDescription}>
      <ProgramHero program={program} />
      <ProgramOverview program={program} />
      <SkillsGrid program={program} />
      <LearningModules program={program} />
      <ProjectShowcase program={program} />
      <ProgramOutcomes program={program} />
      <FAQSection programName={program.name} faqs={program.faqs} />
      <RelatedPrograms relatedSlugs={program.relatedSlugs} />
      <ProgramCTA
        headline={`Ready to Start ${program.name}?`}
        description={`Book a free guided demo session to see how Swarnim Inotecs introduces ${program.name} to students in ${program.gradeRange}.`}
      />
    </PageLayout>
  );
}
