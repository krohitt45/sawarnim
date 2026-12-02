import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProgramMeta } from '../../types';
import { getProgramIcon } from '../../lib/icons';
import { getProgramAccent } from '../../lib/themeAccents';
import { MediaFrame } from '../ui/MediaFrame';
import { Badge } from '../ui/Badge';
import { cn } from '../../lib/cn';

interface ProgramCardProps {
  program: ProgramMeta;
  variant?: 'featured' | 'medium' | 'compact' | 'dark-featured';
  className?: string;
}

export function ProgramCard({
  program,
  variant = 'medium',
  className,
}: ProgramCardProps) {
  const Icon = getProgramIcon(program.icon);
  const isDark = variant === 'dark-featured';
  const isFeatured = variant === 'featured' || variant === 'dark-featured';
  const style = getProgramAccent(program.slug);

  return (
    <Link
      to={program.path}
      className={cn(
        'group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5',
        isDark
          ? 'border-[#334155] bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white hover:border-[#F97316]/60 hover:shadow-[0_22px_44px_-22px_rgba(249,115,22,0.35)]'
          : cn(style.cardBg, style.border, style.hoverBorder, style.hoverShadow, style.hoverGradient),
        isFeatured ? 'p-6 sm:p-7' : 'p-6',
        className,
      )}
    >
      <div
        className={cn(
          'absolute inset-x-0 top-0 h-1 bg-gradient-to-r',
          isDark ? 'from-[#F97316] via-[#EC4899] to-[#7C3AED]' : style.topBarGradient,
        )}
        aria-hidden="true"
      />
      <div className={cn('grid gap-6 pt-0.5', isFeatured && program.image ? 'lg:grid-cols-12 lg:items-center' : '')}>
        <div className={cn('space-y-4', isFeatured && program.image ? 'lg:col-span-7' : '')}>
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-250',
                isDark
                  ? 'bg-gradient-to-br from-[#F97316] to-[#EC4899] text-white shadow-[0_6px_16px_-4px_rgba(249,115,22,0.45)] group-hover:scale-110'
                  : cn(style.iconBg, style.iconText, style.iconHoverBg),
              )}
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" />
            </span>

            <Badge tone={isDark ? 'orange' : style.badgeTone}>
              {program.gradeRange} · {program.level}
            </Badge>
          </div>

          <div className="space-y-2">
            <h3
              className={cn(
                isFeatured ? 'type-h3' : 'type-h4',
                isDark
                  ? 'text-white group-hover:text-[#FDBA74]'
                  : 'text-[#0F172A]',
                'transition-colors',
              )}
            >
              {program.title}
            </h3>
            <p
              className={cn(
                'text-sm leading-relaxed',
                isDark ? 'text-slate-300' : 'text-[#64748B]',
              )}
            >
              {program.summary}
            </p>
          </div>

          <p
            className={cn(
              'font-mono text-[11px] font-semibold',
              isDark ? 'text-[#FDBA74]' : style.textAccent,
            )}
          >
            {program.technologies.join(' · ')}
          </p>
        </div>

        {isFeatured && program.image && (
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl">
              <MediaFrame
                src={program.image}
                alt={program.imageAlt ?? program.title}
                fallbackTitle={program.title}
                aspectClassName="aspect-[4/3]"
              />
            </div>
          </div>
        )}
      </div>

      <div
        className={cn(
          'mt-6 flex items-center justify-between border-t pt-4',
          isDark ? 'border-white/10' : 'border-[#E2E8F0]/80',
        )}
      >
        <span
          className={cn(
            'text-xs font-medium',
            isDark ? 'text-slate-400' : 'text-[#64748B]',
          )}
        >
          {program.category}
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap',
            isDark ? 'text-[#FB923C]' : style.textAccent,
          )}
        >
          <span>Explore Program</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
