import { useRef } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { LearningJourneyHero } from '../components/journey/LearningJourneyHero';
import { LearningPhilosophy } from '../components/journey/LearningPhilosophy';
import { JourneyTimeline } from '../components/journey/JourneyTimeline';
import { TechnologyProgression } from '../components/journey/TechnologyProgression';
import { SkillsProgression } from '../components/journey/SkillsProgression';
import { ProjectProgression } from '../components/journey/ProjectProgression';
import { StudentPortfolioPreview } from '../components/journey/StudentPortfolioPreview';
import { LearningMethods } from '../components/journey/LearningMethods';
import { OnlineOfflinePreview } from '../components/journey/OnlineOfflinePreview';
import { ParentsSection } from '../components/journey/ParentsSection';
import { JourneyFAQ } from '../components/journey/JourneyFAQ';
import { JourneyCTA } from '../components/journey/JourneyCTA';

export function LearningJourneyPage() {
  const roadmapRef = useRef<HTMLElement>(null);

  const handleExploreJourney = () => {
    roadmapRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageLayout
      title="Swarnim Inotecs Learning Journey | Technology Education for Classes 6–12"
      description="Explore the Swarnim Inotecs technology learning journey for Classes 6–12, from computer fundamentals and coding to robotics, AI and real-world projects."
    >
      <LearningJourneyHero onExploreClick={handleExploreJourney} />
      <LearningPhilosophy />
      <JourneyTimeline sectionRef={roadmapRef} />
      <TechnologyProgression />
      <SkillsProgression />
      <ProjectProgression />
      <StudentPortfolioPreview />
      <LearningMethods />
      <OnlineOfflinePreview />
      <ParentsSection />
      <JourneyFAQ />
      <JourneyCTA />
    </PageLayout>
  );
}
