import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  as = 'h2',
  action,
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  const headingStyle =
    as === 'h1' ? 'type-h1' : as === 'h3' ? 'type-h3' : 'type-h2';

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        isCentered ? 'items-center text-center mx-auto max-w-2xl' : 'items-start',
        Boolean(action) && !isCentered && 'sm:flex-row sm:items-end sm:justify-between gap-6',
        className,
      )}
    >
      <div className={cn('space-y-3', !isCentered && 'max-w-2xl')}>
        {eyebrow && (
          <p
            className={cn(
              'inline-flex items-center gap-2 type-label tracking-wide',
              isDark ? 'text-[#22D3EE]' : 'text-[#2563EB]',
            )}
          >
            <span
              className={cn(
                'inline-block h-1.5 w-1.5 rounded-full',
                isDark
                  ? 'bg-[#22D3EE]'
                  : 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED]',
              )}
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <HeadingTag className={cn(headingStyle, isDark ? 'text-white' : 'text-[#0F172A]')}>
          {title}
        </HeadingTag>
        {description && (
          <p
            className={cn(
              'type-body-lg',
              isDark ? 'text-slate-300' : 'text-[#64748B]',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
