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
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  aspectClassName = 'aspect-[16/10]',
  className,
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'relative flex flex-col items-center justify-center overflow-hidden rounded-xl border border-[#DCE8FF] bg-gradient-to-br from-[#F3F7FF] via-white to-[#E6F0FF] p-6 text-center',
          aspectClassName,
          className,
        )}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/15 bg-white text-[#2563EB]">
          <Cpu className="h-5 w-5" aria-hidden="true" />
        </div>
        {fallbackTitle && (
          <p className="mt-3 font-display text-sm font-semibold text-[#0B1F4B]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F7FF]',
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
        className="h-full w-full object-cover"
      />
    </div>
  );
}
