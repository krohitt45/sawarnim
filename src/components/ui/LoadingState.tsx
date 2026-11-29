import { cn } from '../../lib/cn';

interface LoadingStateProps {
  lines?: number;
  label?: string;
  className?: string;
}

export function LoadingState({
  lines = 3,
  label = 'Loading content',
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={label}
      className={cn('space-y-3 py-6', className)}
    >
      <div className="swarnim-skeleton h-5 w-1/3 rounded-md bg-[#E5E7EB]" />
      {Array.from({ length: lines }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'swarnim-skeleton h-3.5 rounded-md bg-[#F3F7FF]',
            index === lines - 1 ? 'w-2/3' : 'w-full',
          )}
        />
      ))}
      <span className="sr-only">{label}</span>
    </div>
  );
}
