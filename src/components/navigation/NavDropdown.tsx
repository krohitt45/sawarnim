import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/cn';
import { getProgramIcon } from '../../lib/icons';
import { useClickOutside } from '../../hooks/useClickOutside';
import type { NavItemConfig } from '../../types';

interface NavDropdownProps {
  item: NavItemConfig;
  linkParentDirectly?: boolean;
}

export function NavDropdown({ item, linkParentDirectly = false }: NavDropdownProps) {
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
                'inline-flex items-center py-2 text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                isActive ? 'text-[#2563EB] font-semibold' : 'text-[#111827] hover:text-[#2563EB]',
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
                isActive ? 'text-[#2563EB]' : 'text-[#64748B] hover:text-[#2563EB]',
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
              'inline-flex items-center gap-1 py-2 text-[0.9375rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer',
              isActive ? 'text-[#2563EB] font-semibold' : 'text-[#111827] hover:text-[#2563EB]',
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
            'pointer-events-none absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#2563EB] transition-transform duration-150 origin-left',
            isActive ? 'scale-x-100' : 'scale-x-0',
          )}
        />
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            aria-label={`${item.label} submenu`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className={cn(
              'absolute left-1/2 top-full z-50 mt-2.5 -translate-x-1/2 rounded-2xl border border-[#E5E7EB] bg-white p-2.5 shadow-[0_20px_44px_-18px_rgba(11,31,75,0.2)]',
              isWide ? 'w-[540px] max-w-[92vw]' : 'w-[290px]',
            )}
          >
            <div className={cn('grid gap-1', isWide ? 'grid-cols-2' : 'grid-cols-1')}>
              {children.map((subItem) => {
                const Icon = getProgramIcon(subItem.icon);
                const subActive = pathname === subItem.path;

                return (
                  <Link
                    key={subItem.path}
                    to={subItem.path}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150',
                      subActive
                        ? 'bg-[#F3F7FF] text-[#2563EB]'
                        : 'text-[#111827] hover:bg-[#F3F7FF]',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors',
                        subActive
                          ? 'border-[#2563EB]/25 bg-white text-[#2563EB]'
                          : 'border-[#E5E7EB] bg-[#F8FAFF] text-[#2563EB] group-hover:border-[#2563EB]/25 group-hover:bg-white',
                      )}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span
                        className={cn(
                          'block text-sm font-semibold leading-snug',
                          subActive
                            ? 'text-[#2563EB]'
                            : 'text-[#0B1F4B] group-hover:text-[#2563EB]',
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
