import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface BadgeProps {
  children: ReactNode;
  tone?: 'brand' | 'neutral' | 'success' | 'dark';
  className?: string;
}

const TONE_STYLES = {
  brand: 'text-[#2563EB]',
  neutral: 'text-[#64748B]',
  success: 'text-[#16A34A]',
  dark: 'text-[#60A5FA]',
};

/**
 * Clean unboxed metadata label following zero-pill typographic discipline.
 */
export function Badge({ children, tone = 'brand', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide whitespace-nowrap',
        TONE_STYLES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
