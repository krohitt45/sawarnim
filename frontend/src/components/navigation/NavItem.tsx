import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/cn';

interface NavItemProps {
  label: string;
  path: string;
  exact?: boolean;
  onClick?: () => void;
}

export function NavItem({ label, path, exact = false, onClick }: NavItemProps) {
  const { pathname } = useLocation();
  const isActive = exact
    ? pathname === path
    : pathname === path || pathname.startsWith(`${path}/`);

  return (
    <Link
      to={path}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'group relative inline-flex items-center py-2 text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200',
        isActive ? 'text-[#2563EB] font-semibold' : 'text-[#1E293B] hover:text-[#2563EB]',
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left',
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 opacity-75',
        )}
      />
    </Link>
  );
}
