import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ProgramMeta } from '../../types';
import { getProgramIcon } from '../../lib/icons';
import { MediaFrame } from '../ui/MediaFrame';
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

  return (
    <Link
      to={program.path}
      className={cn(
        'group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 hover:-translate-y-1',
        isDark
          ? 'border-[#1E3A7A] bg-[#0B1F4B] text-white hover:border-[#60A5FA] hover:shadow-[0_22px_44px_-24px_rgba(11,31,75,0.45)]'
          : variant === 'featured'
            ? 'border-[#DCE8FF] bg-gradient-to-br from-white via-white to-[#F3F7FF] hover:border-[#2563EB] hover:shadow-[0_20px_40px_-24px_rgba(37,99,235,0.32)]'
            : variant === 'compact'
              ? 'border-[#E5E7EB] bg-[#F8FAFF] hover:border-[#2563EB] hover:bg-white hover:shadow-[0_16px_32px_-22px_rgba(11,31,75,0.2)]'
              : 'border-[#E5E7EB] bg-white hover:border-[#2563EB] hover:shadow-[0_18px_36px_-22px_rgba(11,31,75,0.2)]',
        isFeatured ? 'p-6 sm:p-7' : 'p-6',
        className,
      )}
    >
      <div className={cn('grid gap-6', isFeatured && program.image ? 'lg:grid-cols-12 lg:items-center' : '')}>
        <div className={cn('space-y-4', isFeatured && program.image ? 'lg:col-span-7' : '')}>
          <div className="flex items-center justify-between gap-3">
            <span
              className={cn(
                'flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-200 group-hover:scale-105',
                isDark
                  ? 'bg-white/10 text-[#60A5FA] group-hover:bg-[#2563EB] group-hover:text-white'
                  : 'bg-[#F3F7FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
              )}
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" />
            </span>

            <span
              className={cn(
                'text-xs font-medium whitespace-nowrap',
                isDark ? 'text-slate-300' : 'text-[#64748B]',
              )}
            >
              {program.gradeRange} · {program.level}
            </span>
          </div>

          <div className="space-y-2">
            <h3
              className={cn(
                isFeatured ? 'type-h3' : 'type-h4',
                isDark
                  ? 'text-white group-hover:text-[#60A5FA]'
                  : 'text-[#0B1F4B] group-hover:text-[#2563EB]',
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

          {/* Unboxed clean technology tags separated typographically */}
          <p
            className={cn(
              'font-mono text-[11px] font-medium',
              isDark ? 'text-[#93C5FD]' : 'text-[#2563EB]',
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
                className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}
      </div>

      <div
        className={cn(
          'mt-6 flex items-center justify-between border-t pt-4',
          isDark ? 'border-white/10' : 'border-[#E5E7EB]/80',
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
            isDark ? 'text-[#60A5FA]' : 'text-[#2563EB]',
          )}
        >
          <span>Explore Program</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
