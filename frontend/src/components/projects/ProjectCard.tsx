import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProjectDetailData } from '../../data/projectsShowcase';
import { MediaFrame } from '../ui/MediaFrame';
import { Badge } from '../ui/Badge';
import { getProjectAccent } from '../../lib/themeAccents';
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
  const style = getProjectAccent(project.categoryLabel);

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5',
        style.cardBg,
        style.border,
        style.hoverBorder,
        style.hoverShadow,
        style.hoverGradient,
        isWide && 'lg:grid lg:grid-cols-12 lg:items-stretch',
      )}
    >
      <div className={`absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
      {/* Image Container */}
      <div
        className={cn(
          'p-3 pt-4 pb-0',
          isWide && 'lg:col-span-7 lg:p-4 lg:pr-0 lg:pt-4',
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
          {/* Colored Badge & Difficulty */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
            <Badge tone={style.badgeTone}>{project.categoryLabel}</Badge>
            <span>{project.difficulty}</span>
          </div>

          <h3
            className={cn(
              'font-display font-bold tracking-tight text-[#0F172A] transition-colors',
              isWide ? 'text-2xl' : 'text-xl',
            )}
          >
            <Link to={project.route} className="focus-visible:outline-none focus-visible:underline">
              {project.name}
            </Link>
          </h3>

          <p className="text-sm leading-relaxed text-[#475569]">{project.shortDescription}</p>

          {/* Interactive Technology Filter Links */}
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
                    className={cn('font-medium text-[#475569] transition-colors cursor-pointer whitespace-nowrap', `hover:${style.textAccent}`)}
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
            className={cn('inline-flex items-center gap-1.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0', style.textAccent)}
          >
            <span>Explore Project</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
