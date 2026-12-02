import { useState } from 'react';
import { Cpu } from 'lucide-react';
import { cn } from '../../lib/cn';

interface MediaFrameProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
  hoverZoom?: boolean;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  aspectClassName = 'aspect-[16/10]',
  className,
  priority = false,
  hoverZoom = true,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[#2563EB]/15 bg-gradient-to-br from-[#F5F9FF] via-white to-[#F8F5FF] p-6 text-center',
          aspectClassName,
          className,
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-white text-[#2563EB] shadow-sm">
          <Cpu className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="mt-3 font-display text-sm font-semibold text-[#0F172A]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'group/media relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] shadow-[0_8px_24px_-14px_rgba(15,23,42,0.12)]',
        aspectClassName,
        className,
      )}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={cn(
          'h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          hoverZoom && 'group-hover/media:scale-105 group-hover:scale-105',
        )}
      />
    </div>
  );
}
