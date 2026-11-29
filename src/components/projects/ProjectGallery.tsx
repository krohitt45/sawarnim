import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, RotateCcw, SearchX } from 'lucide-react';
import {
  PROJECTS_CATALOG,
  type ProjectCategory,
  type ProjectDifficulty,
} from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { ProjectSearch } from './ProjectSearch';
import { ProjectFilters } from './ProjectFilters';
import { ProjectCard } from './ProjectCard';
import { cn } from '../../lib/cn';

interface ProjectGalleryProps {
  sectionId?: string;
}

export function ProjectGallery({ sectionId = 'project-gallery' }: ProjectGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [selectedDifficulty, setSelectedDifficulty] = useState<ProjectDifficulty>('All Levels');
  const [selectedTechnology, setSelectedTechnology] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const hasActiveFilters =
    selectedCategory !== 'All Projects' ||
    selectedDifficulty !== 'All Levels' ||
    selectedTechnology !== 'All' ||
    searchQuery.trim().length > 0;

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PROJECTS_CATALOG.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All Projects' || project.categories.includes(selectedCategory);

      const matchesDifficulty =
        selectedDifficulty === 'All Levels' || project.difficulty === selectedDifficulty;

      const matchesTechnology =
        selectedTechnology === 'All' || project.technologies.includes(selectedTechnology);

      const matchesSearch =
        normalizedQuery.length === 0 ||
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery) ||
        project.categoryLabel.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery)) ||
        project.searchKeywords.some((keyword) => keyword.toLowerCase().includes(normalizedQuery));

      return matchesCategory && matchesDifficulty && matchesTechnology && matchesSearch;
    });
  }, [selectedCategory, selectedDifficulty, selectedTechnology, searchQuery]);

  const handleClearFilters = () => {
    setSelectedCategory('All Projects');
    setSelectedDifficulty('All Levels');
    setSelectedTechnology('All');
    setSearchQuery('');
  };

  const handleTechnologySelect = (technology: string) => {
    setSelectedTechnology(technology);
  };

  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24"
    >
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Student Innovation Gallery"
            title="What You Can Actually Build."
            description="Filter by domain, difficulty, or technology—or search for a topic like robot, sensor, or Python to discover hands-on builds."
          />
        </Reveal>

        {/* Search & Interactive Filters Control Surface */}
        <div className="space-y-5">
          <ProjectSearch value={searchQuery} onChange={setSearchQuery} />

          <ProjectFilters
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            selectedTechnology={selectedTechnology}
            onTechnologyChange={setSelectedTechnology}
            resultCount={filteredProjects.length}
            totalCount={PROJECTS_CATALOG.length}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Gallery Grid or Empty State */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${selectedDifficulty}-${selectedTechnology}-${searchQuery.trim()}`}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
            >
              {filteredProjects.map((project, index) => {
                // Asymmetric editorial rhythm when showing full or multi-project results
                const isAsymmetricDefault = !hasActiveFilters && filteredProjects.length >= 6;
                let spanClass = 'lg:col-span-4';
                let cardLayout: 'wide' | 'tall' | 'standard' | 'compact' = 'standard';

                if (isAsymmetricDefault) {
                  if (index === 0 || index === 4) {
                    spanClass = 'md:col-span-2 lg:col-span-8';
                    cardLayout = 'wide';
                  } else if (index === 1 || index === 5) {
                    spanClass = 'lg:col-span-4';
                    cardLayout = 'tall';
                  } else if (index === 2 || index === 6) {
                    spanClass = 'lg:col-span-6';
                    cardLayout = 'standard';
                  } else {
                    spanClass = 'lg:col-span-6';
                    cardLayout = 'compact';
                  }
                } else if (filteredProjects.length === 1) {
                  spanClass = 'md:col-span-2 lg:col-span-10 lg:col-start-2';
                  cardLayout = 'wide';
                } else if (filteredProjects.length === 2) {
                  spanClass = 'lg:col-span-6';
                  cardLayout = 'standard';
                } else if (filteredProjects.length === 4) {
                  spanClass = 'lg:col-span-6';
                  cardLayout = 'standard';
                }

                return (
                  <div key={project.slug} className={cn('h-full', spanClass)}>
                    <ProjectCard
                      project={project}
                      layout={cardLayout}
                      onTechnologyClick={handleTechnologySelect}
                    />
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="empty-state"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-[#DCE8FF] bg-white px-6 py-16 text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                <SearchX className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#0B1F4B]">
                No matching projects found
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#64748B]">
                {selectedCategory === 'Artificial Intelligence'
                  ? 'Our Artificial Intelligence builds are introduced as advanced student capstones inside our dedicated AI track. Reset filters to browse all 8 featured builds or explore the AI program directly.'
                  : 'Try adjusting your category, difficulty level, technology filter, or search keywords to explore more hands-on projects.'}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Clear Filters</span>
                </button>
                <Button
                  to={
                    selectedCategory === 'Artificial Intelligence'
                      ? '/programs/artificial-intelligence'
                      : '/programs'
                  }
                  variant="secondary"
                  size="md"
                >
                  <span>
                    {selectedCategory === 'Artificial Intelligence'
                      ? 'Explore AI Program'
                      : 'Explore Programs'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
