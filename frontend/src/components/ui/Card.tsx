import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type CardAccent = 'blue' | 'violet' | 'cyan' | 'green' | 'orange' | 'amber' | 'pink';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  surface?: 'white' | 'subtle' | 'navy';
  accent?: CardAccent;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const SURFACE_STYLES = {
  white: 'bg-white border border-[#E2E8F0] shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)]',
  subtle: 'bg-[#F5F9FF] border border-[#2563EB]/15 shadow-[0_8px_24px_-14px_rgba(37,99,235,0.1)]',
  navy: 'bg-[#0F172A] border border-white/10 text-white shadow-[0_14px_34px_-16px_rgba(15,23,42,0.4)]',
};

const ACCENT_INTERACTIVE_STYLES: Record<CardAccent, string> = {
  blue: 'hover:border-[#2563EB]/45 hover:shadow-[0_18px_38px_-16px_rgba(37,99,235,0.25)]',
  violet: 'hover:border-[#7C3AED]/45 hover:shadow-[0_18px_38px_-16px_rgba(124,58,237,0.25)]',
  cyan: 'hover:border-[#06B6D4]/45 hover:shadow-[0_18px_38px_-16px_rgba(6,182,212,0.25)]',
  green: 'hover:border-[#10B981]/45 hover:shadow-[0_18px_38px_-16px_rgba(16,185,129,0.25)]',
  orange: 'hover:border-[#F97316]/45 hover:shadow-[0_18px_38px_-16px_rgba(249,115,22,0.25)]',
  amber: 'hover:border-[#F59E0B]/45 hover:shadow-[0_18px_38px_-16px_rgba(245,158,11,0.25)]',
  pink: 'hover:border-[#EC4899]/45 hover:shadow-[0_18px_38px_-16px_rgba(236,72,153,0.25)]',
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
  accent = 'blue',
  padding = 'md',
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
        SURFACE_STYLES[surface],
        PADDING_STYLES[padding],
        interactive && 'hover:-translate-y-1.5',
        interactive && ACCENT_INTERACTIVE_STYLES[accent],
        className,
      )}
    >
      {children}
    </div>
  );
}
