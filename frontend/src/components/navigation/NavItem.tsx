import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/cn';

interface NavItemProps {
  label: string;
  path: string;
  exact?: boolean;
  tone?: 'light' | 'dark';
  onClick?: () => void;
}

export function NavItem({ label, path, exact = false, tone = 'light', onClick }: NavItemProps) {
  const { pathname } = useLocation();
  const isActive = exact
    ? pathname === path
    : pathname === path || pathname.startsWith(`${path}/`);
  const isDark = tone === 'dark';

  return (
    <Link
      to={path}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'group relative inline-flex items-center py-2 text-[0.875rem] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200',
        isDark
          ? isActive
            ? 'text-[#67E8F9] font-semibold'
            : 'text-slate-200 hover:text-[#67E8F9]'
          : isActive
            ? 'text-[#2563EB] font-semibold'
            : 'text-[#1E293B] hover:text-[#2563EB]',
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left',
          isDark
            ? 'bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]'
            : 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED]',
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 opacity-75',
        )}
      />
    </Link>
  );
}
