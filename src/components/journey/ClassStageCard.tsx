import type { ClassStageData } from '../../data/learningJourney';
import { getProgramIcon } from '../../lib/icons';
import { cn } from '../../lib/cn';

interface ClassStageCardProps {
  stage: ClassStageData;
  isSelected: boolean;
  isReached: boolean;
  onSelect: () => void;
  layout?: 'horizontal' | 'vertical';
}

export function ClassStageCard({
  stage,
  isSelected,
  isReached,
  onSelect,
  layout = 'horizontal',
}: ClassStageCardProps) {
  const Icon = getProgramIcon(stage.icon);

  if (layout === 'vertical') {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isSelected}
        className={cn(
          'flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer',
          isSelected
            ? 'border-[#2563EB] bg-[#EFF6FF] shadow-sm'
            : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/45',
        )}
      >
        <span
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors',
            isSelected
              ? 'bg-[#2563EB] text-white'
              : isReached
                ? 'bg-[#DBEAFE] text-[#2563EB]'
                : 'bg-[#F8FAFF] text-[#64748B]',
          )}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="block font-mono text-xs font-semibold text-[#2563EB]">
            {stage.classLabel}
          </span>
          <span className="block font-display text-sm font-bold text-[#0B1F4B]">
            {stage.stageName}
          </span>
          <span className="block truncate text-xs text-[#64748B]">{stage.theme}</span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isSelected}
      className={cn(
        'group relative flex flex-col items-center rounded-2xl border px-3 py-4 text-center transition-all duration-200 cursor-pointer',
        isSelected
          ? 'border-[#2563EB] bg-white shadow-[0_14px_30px_-18px_rgba(37,99,235,0.45)] -translate-y-1'
          : 'border-[#DCE8FF] bg-white/85 hover:border-[#2563EB]/50 hover:bg-white hover:-translate-y-0.5',
      )}
    >
      <span
        className={cn(
          'relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border transition-colors duration-200',
          isSelected
            ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm'
            : isReached
              ? 'border-[#93C5FD] bg-[#EFF6FF] text-[#2563EB]'
              : 'border-[#E5E7EB] bg-[#F8FAFF] text-[#64748B] group-hover:text-[#2563EB]',
        )}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" />
      </span>

      <span className="mt-3 font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
        {stage.classLabel}
      </span>
      <span className="mt-0.5 font-display text-xs font-bold leading-snug text-[#0B1F4B]">
        {stage.stageName}
      </span>
    </button>
  );
}
