import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn';
import { getProgramIcon } from '../../lib/icons';
import { getNavItemAccent } from '../../lib/themeAccents';
import { useClickOutside } from '../../hooks/useClickOutside';
import type { NavItemConfig } from '../../types';

interface NavDropdownProps {
  item: NavItemConfig;
  linkParentDirectly?: boolean;
  tone?: 'light' | 'dark';
}

export function NavDropdown({
  item,
  linkParentDirectly = false,
  tone = 'light',
}: NavDropdownProps) {
  const isDark = tone === 'dark';
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const children = item.children ?? [];
  const isActive = children.some(
    (child) => pathname === child.path || pathname.startsWith(`${child.path}/`),
  );

  useClickOutside(containerRef, isOpen, () => setIsOpen(false));

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  const isWide = children.length > 4;

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="relative inline-flex items-center gap-0.5">
        {linkParentDirectly ? (
          <>
            <Link
              to={item.path}
              onClick={() => setIsOpen(false)}
              aria-current={pathname === item.path ? 'page' : undefined}
              className={cn(
                'inline-flex items-center py-2 text-[0.875rem] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150',
                isDark
                  ? isActive
                    ? 'text-[#67E8F9] font-semibold'
                    : 'text-slate-200 hover:text-[#67E8F9]'
                  : isActive
                    ? 'text-[#2563EB] font-semibold'
                    : 'text-[#111827] hover:text-[#2563EB]',
              )}
            >
              {item.label}
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-haspopup="menu"
              aria-label={`Toggle ${item.label} menu`}
              className={cn(
                'inline-flex h-8 w-6 items-center justify-center rounded-md transition-colors duration-150 cursor-pointer',
                isDark
                  ? isActive
                    ? 'text-[#67E8F9]'
                    : 'text-slate-300 hover:text-[#67E8F9]'
                  : isActive
                    ? 'text-[#2563EB]'
                    : 'text-[#64748B] hover:text-[#2563EB]',
              )}
            >
              <ChevronDown
                className={cn('h-4 w-4 transition-transform duration-150', isOpen && 'rotate-180')}
                aria-hidden="true"
              />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-haspopup="menu"
            className={cn(
              'inline-flex items-center gap-1 py-2 text-[0.875rem] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
              isDark
                ? isActive
                  ? 'text-[#67E8F9] font-semibold'
                  : 'text-slate-200 hover:text-[#67E8F9]'
                : isActive
                  ? 'text-[#2563EB] font-semibold'
                  : 'text-[#111827] hover:text-[#2563EB]',
            )}
          >
            <span>{item.label}</span>
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-150', isOpen && 'rotate-180')}
              aria-hidden="true"
            />
          </button>
        )}

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left',
            isActive ? 'scale-x-100' : 'scale-x-0',
          )}
        />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            aria-label={`${item.label} submenu`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.97 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'absolute left-1/2 top-full z-50 mt-2.5 -translate-x-1/2 rounded-2xl border border-[#E2E8F0] bg-white p-2.5 shadow-[0_22px_48px_-16px_rgba(15,23,42,0.25),0_0_0_1px_rgba(37,99,235,0.08)]',
              isWide ? 'w-[540px] max-w-[92vw]' : 'w-[290px]',
            )}
          >
            <div className={cn('grid gap-1', isWide ? 'grid-cols-2' : 'grid-cols-1')}>
              {children.map((subItem) => {
                const Icon = getProgramIcon(subItem.icon);
                const subActive = pathname === subItem.path;
                const accent = getNavItemAccent(subItem.path, subItem.label);

                return (
                  <Link
                    key={subItem.path}
                    to={subItem.path}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-all duration-200',
                      subActive
                        ? cn(accent.cardBg, accent.textAccent)
                        : 'text-[#1E293B] hover:bg-gradient-to-r hover:from-[#F5F9FF] hover:to-[#F8F5FF]',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-200',
                        accent.iconBg,
                        accent.iconText,
                        accent.iconHoverBg,
                      )}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          'block text-sm font-semibold leading-snug transition-colors duration-200',
                          subActive
                            ? accent.textAccent
                            : 'text-[#0F172A] group-hover:text-[#2563EB]',
                        )}
                      >
                        {subItem.label}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-[#64748B]">
                        {subItem.description}
                      </span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
