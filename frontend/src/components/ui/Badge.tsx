import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export type BadgeTone =
  | 'brand'
  | 'neutral'
  | 'success'
  | 'dark'
  | 'violet'
  | 'cyan'
  | 'orange'
  | 'amber'
  | 'pink'
  | 'green';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_STYLES: Record<BadgeTone, string> = {
  brand: 'bg-[#2563EB]/10 text-[#1D4ED8] border-[#2563EB]/20',
  neutral: 'bg-slate-100 text-[#475569] border-slate-200',
  success: 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/25',
  green: 'bg-[#10B981]/10 text-[#047857] border-[#10B981]/25',
  dark: 'bg-[#06B6D4]/15 text-[#67E8F9] border-[#06B6D4]/30',
  violet: 'bg-[#7C3AED]/10 text-[#6D28D9] border-[#7C3AED]/20',
  cyan: 'bg-[#06B6D4]/10 text-[#0E7490] border-[#06B6D4]/25',
  orange: 'bg-[#F97316]/10 text-[#C2410C] border-[#F97316]/25',
  amber: 'bg-[#F59E0B]/12 text-[#B45309] border-[#F59E0B]/25',
  pink: 'bg-[#EC4899]/10 text-[#BE185D] border-[#EC4899]/20',
};

export function Badge({ children, tone = 'brand', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide whitespace-nowrap transition-colors duration-200',
        TONE_STYLES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
