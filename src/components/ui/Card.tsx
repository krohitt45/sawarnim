import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  surface?: 'white' | 'subtle' | 'navy';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const SURFACE_STYLES = {
  white: 'bg-white border border-[#E5E7EB]',
  subtle: 'bg-[#F3F7FF] border border-[#DCE8FF]',
  navy: 'bg-[#0B1F4B] border border-white/10 text-white',
};

const PADDING_STYLES = {
  none: '',
  sm: 'p-5',
  md: 'p-6',
  lg: 'p-7 sm:p-8',
};

export function Card({
  children,
  className,
  interactive = false,
  surface = 'white',
  padding = 'md',
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-200 ease-out',
        SURFACE_STYLES[surface],
        PADDING_STYLES[padding],
        interactive &&
          'hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_14px_32px_-18px_rgba(11,31,75,0.18)]',
        className,
      )}
    >
      {children}
    </div>
  );
}
