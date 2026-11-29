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
        'relative inline-flex items-center py-2 text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
        isActive ? 'text-[#2563EB] font-semibold' : 'text-[#111827] hover:text-[#2563EB]',
      )}
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB] transition-transform duration-150 origin-left',
          isActive ? 'scale-x-100' : 'scale-x-0',
        )}
      />
    </Link>
  );
}
