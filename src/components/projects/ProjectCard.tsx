import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectDetailData } from '../../data/projectsShowcase';
import { MediaFrame } from '../ui/MediaFrame';
import { cn } from '../../lib/cn';

interface ProjectCardProps {
  project: ProjectDetailData;
  layout?: 'wide' | 'tall' | 'standard' | 'compact';
  onTechnologyClick?: (technology: string) => void;
}

export function ProjectCard({
  project,
  layout = 'standard',
  onTechnologyClick,
}: ProjectCardProps) {
  const isWide = layout === 'wide';

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-[0_22px_45px_-28px_rgba(11,31,75,0.28)]',
        isWide && 'lg:grid lg:grid-cols-12 lg:items-stretch',
      )}
    >
      {/* Image Container */}
      <div
        className={cn(
          'p-3 pb-0',
          isWide && 'lg:col-span-7 lg:p-4 lg:pr-0',
        )}
      >
        <Link to={project.route} className="block h-full overflow-hidden rounded-xl">
          <MediaFrame
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.name}
            aspectClassName={
              isWide
                ? 'aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[280px]'
                : layout === 'tall'
                  ? 'aspect-[4/3]'
                  : layout === 'compact'
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/3]'
            }
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </Link>
      </div>

      {/* Content Column */}
      <div
        className={cn(
          'flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6',
          isWide && 'lg:col-span-5 lg:p-7',
        )}
      >
        <div className="space-y-3">
          {/* Unboxed Metadata: Category · Difficulty */}
          <p className="text-xs font-medium text-[#64748B]">
            <span className="font-semibold text-[#2563EB]">{project.categoryLabel}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1]">
              ·
            </span>
            <span>{project.difficulty}</span>
          </p>

          <h3
            className={cn(
              'font-display font-bold tracking-tight text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]',
              isWide ? 'text-2xl' : 'text-xl',
            )}
          >
            <Link to={project.route} className="focus-visible:outline-none focus-visible:underline">
              {project.name}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-[#475569]">{project.shortDescription}</p>

          {/* Interactive Technology Filter Links (Clean inline typography, zero static pills) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs text-[#64748B]">
            {project.technologies.map((tech, index) => (
              <span key={tech} className="inline-flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                )}
                {onTechnologyClick ? (
                  <button
                    type="button"
                    onClick={() => onTechnologyClick(tech)}
                    className="font-medium text-[#475569] transition-colors hover:text-[#2563EB] cursor-pointer whitespace-nowrap"
                    title={`Filter by ${tech}`}
                  >
                    {tech}
                  </button>
                ) : (
                  <span className="font-medium text-[#475569]">{tech}</span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Navigation Footer */}
        <div className="flex items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4">
          <span className="text-xs font-medium text-[#64748B]">{project.recommendedClasses.split(' ')[0] === 'Classes' ? project.recommendedClasses.split(' (')[0] : project.recommendedClasses}</span>
          <Link
            to={project.route}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
          >
            <span>Explore Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
