import { PageLayout } from '../components/layout/PageLayout';
import { HeroSection } from '../components/home/HeroSection';
import { ValueStripSection } from '../components/home/ValueStripSection';
import { IntroductionSection } from '../components/home/IntroductionSection';
import { ProgramsPreviewSection } from '../components/home/ProgramsPreviewSection';
import { LearningJourneySection } from '../components/home/LearningJourneySection';
import { ProjectShowcaseSection } from '../components/home/ProjectShowcaseSection';
import { WhySwarnimInotecsSection } from '../components/home/WhySwarnimTechsSection';
import { TechInspirationSection } from '../components/home/TechInspirationSection';
import { SchoolsPreviewSection } from '../components/home/SchoolsPreviewSection';
import { LearningModesSection } from '../components/home/LearningModesSection';
import { DemoCtaSection } from '../components/home/DemoCtaSection';
import { WEBSITE_CONFIG } from '../data/website';

export function HomePage() {
  return (
    <PageLayout
      title={WEBSITE_CONFIG.brandName}
      description="From computer fundamentals and coding to robotics, electronics and artificial intelligence, Swarnim Inotecs empowers students from Classes 6–12 to build real-world technology."
    >
      <HeroSection />
      <ValueStripSection />
      <IntroductionSection />
      <ProgramsPreviewSection />
      <LearningJourneySection />
      <ProjectShowcaseSection />
      <WhySwarnimInotecsSection />
      <TechInspirationSection />
      <SchoolsPreviewSection />
      <LearningModesSection />
      <DemoCtaSection />
    </PageLayout>
  );
}
