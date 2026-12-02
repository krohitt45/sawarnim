import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  ALL_PROJECT_TECHNOLOGIES,
  PROJECT_CATEGORIES,
  PROJECT_DIFFICULTIES,
  type ProjectCategory,
  type ProjectDifficulty,
} from '../../data/projectsShowcase';
import { cn } from '../../lib/cn';

interface ProjectFiltersProps {
  selectedCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  selectedDifficulty: ProjectDifficulty;
  onDifficultyChange: (difficulty: ProjectDifficulty) => void;
  selectedTechnology: string;
  onTechnologyChange: (technology: string) => void;
  resultCount: number;
  totalCount: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export function ProjectFilters({
  selectedCategory,
  onCategoryChange,
  selectedDifficulty,
  onDifficultyChange,
  selectedTechnology,
  onTechnologyChange,
  resultCount,
  totalCount,
  hasActiveFilters,
  onClearFilters,
}: ProjectFiltersProps) {
  return (
    <div className="space-y-5">
      {/* Desktop / Tablet Category Tabs */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs font-semibold text-[#0B1F4B]">Filter by Category</p>
          <p className="text-xs font-medium text-[#64748B] tabular-nums">
            Showing <span className="font-semibold text-[#0B1F4B]">{resultCount}</span> of{' '}
            {totalCount} projects
          </p>
        </div>

        {/* Mobile Category Dropdown */}
        <div className="sm:hidden">
          <label htmlFor="mobile-category-select" className="sr-only">
            Select project category
          </label>
          <select
            id="mobile-category-select"
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value as ProjectCategory)}
            className="h-11 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-sm font-medium text-[#0B1F4B] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
          >
            {PROJECT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Desktop Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="hidden flex-wrap items-center gap-1.5 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFF] p-1.5 sm:flex"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={cn(
                  'rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0',
                  isActive
                    ? 'bg-[#0B1F4B] text-white shadow-sm'
                    : 'text-[#475569] hover:bg-white hover:text-[#0B1F4B]',
                )}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Filter Row: Difficulty + Technology + Clear */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F4B] shrink-0">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
            <span>Refine:</span>
          </div>

          {/* Difficulty Selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="difficulty-filter" className="text-xs font-medium text-[#64748B] whitespace-nowrap">
              Difficulty
            </label>
            <select
              id="difficulty-filter"
              value={selectedDifficulty}
              onChange={(event) => onDifficultyChange(event.target.value as ProjectDifficulty)}
              className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#0B1F4B] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            >
              {PROJECT_DIFFICULTIES.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          {/* Technology Selector */}
          <div className="flex items-center gap-2">
            <label htmlFor="technology-filter" className="text-xs font-medium text-[#64748B] whitespace-nowrap">
              Technology
            </label>
            <select
              id="technology-filter"
              value={selectedTechnology}
              onChange={(event) => onTechnologyChange(event.target.value)}
              className="h-10 rounded-lg border border-[#CBD5E1] bg-white px-3 text-xs font-semibold text-[#0B1F4B] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
            >
              <option value="All">All Technologies</option>
              {ALL_PROJECT_TECHNOLOGIES.map((tech) => (
                <option key={tech} value={tech}>
                  {tech}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex h-10 items-center justify-center gap-1.5 self-start rounded-lg border border-[#DCE8FF] bg-[#EFF6FF] px-3.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE] hover:text-[#1D4ED8] cursor-pointer whitespace-nowrap shrink-0 lg:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
}
