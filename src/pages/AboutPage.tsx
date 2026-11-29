import { PageLayout } from '../components/layout/PageLayout';
import { AboutHero } from '../components/about/AboutHero';
import { ProblemSection } from '../components/about/ProblemSection';
import { BrandStory } from '../components/about/BrandStory';
import { BeliefSection } from '../components/about/BeliefSection';
import { LearningPhilosophy } from '../components/about/LearningPhilosophy';
import { TechnologyEcosystem } from '../components/about/TechnologyEcosystem';
import { MissionVision } from '../components/about/MissionVision';
import { TeachingMethod } from '../components/about/TeachingMethod';
import { Differentiators } from '../components/about/Differentiators';
import { AudienceSection } from '../components/about/AudienceSection';
import { FutureTimeline } from '../components/about/FutureTimeline';
import { AboutCTA } from '../components/about/AboutCTA';

export function AboutPage() {
  return (
    <PageLayout
      title="About Swarnim Inotecs | Building Tomorrow's Innovators. Starting Today."
      description="Swarnim Inotecs is focused on making technology education more practical, creative and meaningful for students in Classes 6–12 through coding, robotics, electronics, and real-world projects."
    >
      {/* 1. HERO — OUR BELIEF */}
      <AboutHero />

      {/* 2. THE PROBLEM — TECHNOLOGY IS EVERYWHERE */}
      <ProblemSection />

      {/* 3. OUR STORY */}
      <BrandStory />

      {/* 4. OUR BELIEF */}
      <BeliefSection />

      {/* 5. OUR LEARNING PHILOSOPHY */}
      <LearningPhilosophy />

      {/* 6. OUR TECHNOLOGY WORLD */}
      <TechnologyEcosystem />

      {/* 7 & 8. OUR MISSION & OUR VISION */}
      <MissionVision />

      {/* 9. HOW WE TEACH */}
      <TeachingMethod />

      {/* 10. WHAT MAKES US DIFFERENT */}
      <Differentiators />

      {/* 11. WHO WE INSPIRE */}
      <AudienceSection />

      {/* 12. OUR FUTURE */}
      <FutureTimeline />

      {/* 13. FINAL CTA */}
      <AboutCTA />
    </PageLayout>
  );
}
