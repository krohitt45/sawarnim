import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';
import { WEBSITE_CONFIG } from '../../data/website';
import logoImg from '../../assets/images/logo.png';

interface LogoProps {
  tone?: 'light' | 'dark';
  className?: string;
  onClick?: () => void;
}

/**
 * Modular Swarnim Inotecs brand logo.
 */
export function Logo({ tone = 'light', className, onClick }: LogoProps) {
  const isDark = tone === 'dark';

  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${WEBSITE_CONFIG.brandName} — Go to homepage`}
      className={cn(
        'inline-flex items-center gap-2.5 sm:gap-3 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#2563EB] group',
        className,
      )}
    >
      <span
        className={cn(
          'flex items-center justify-center rounded-xl overflow-hidden shrink-0 transition-transform duration-200 group-hover:scale-105',
          isDark
            ? 'bg-white p-1 shadow-md h-10 w-10 sm:h-11 sm:w-11'
            : 'bg-transparent h-10 w-10 sm:h-11 sm:w-11',
        )}
        aria-hidden="true"
      >
        <img
          src={logoImg}
          alt={WEBSITE_CONFIG.brandName}
          className="h-full w-full object-contain"
        />
      </span>
      <span
        className={cn(
          'font-display text-[1.125rem] sm:text-[1.2rem] font-extrabold tracking-tight whitespace-nowrap shrink-0 transition-colors',
          isDark ? 'text-white' : 'text-[#0B1F4B]',
        )}
      >
        Swarnim <span className={isDark ? 'text-[#60A5FA]' : 'text-[#2563EB]'}>Inotecs</span>
      </span>
    </Link>
  );
}
