import { PageLayout } from '../components/layout/PageLayout';
import { ProjectsHero } from '../components/projects/ProjectsHero';
import { FeaturedProject } from '../components/projects/FeaturedProject';
import { ProjectGallery } from '../components/projects/ProjectGallery';
import { ProjectLearningProcess } from '../components/projects/ProjectLearningProcess';
import { WhatStudentsLearn } from '../components/projects/WhatStudentsLearn';
import { ProjectLevels } from '../components/projects/ProjectLevels';
import { ProjectsByClass } from '../components/projects/ProjectsByClass';
import { ProjectCTA } from '../components/projects/ProjectCTA';

export function ProjectsPage() {
  const handleExploreScroll = () => {
    const galleryEl = document.getElementById('project-gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageLayout
      title="Student Technology Projects Showcase | Swarnim Inotecs"
      description="Explore practical student technology projects across robotics, electronics, IoT, automation, Python coding, and web development for Classes 6–12 at Swarnim Inotecs."
    >
      {/* Section 1: Project Hero with Collage */}
      <ProjectsHero onExploreClick={handleExploreScroll} />

      {/* Section 4: Featured Project (Rain Detection System) */}
      <FeaturedProject />

      {/* Sections 2, 3, 5, 6: Interactive Category Filters, Search, Difficulty/Tech Filters & Asymmetric Gallery */}
      <ProjectGallery sectionId="project-gallery" />

      {/* Section 7: 7-Step Project Learning Process */}
      <ProjectLearningProcess />

      {/* Section 8: What Students Learn (Interactive 9-Skill Showcase) */}
      <WhatStudentsLearn />

      {/* Section 9: 4 Project Progression Levels */}
      <ProjectLevels />

      {/* Section 10: Projects for Different Classes (6–12) */}
      <ProjectsByClass />

      {/* Section 11: Final Project Showcase CTA */}
      <ProjectCTA />
    </PageLayout>
  );
}
