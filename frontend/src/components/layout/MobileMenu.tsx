import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { WEBSITE_CONFIG } from '../../data/website';
import { getProgramIcon } from '../../lib/icons';
import { getNavItemAccent } from '../../lib/themeAccents';
import { cn } from '../../lib/cn';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [expandedGroup, setExpandedGroup] = useState<string | null>('programs');

  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleGroup = (id: string) => {
    setExpandedGroup((current) => (current === id ? null : id));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          key="mobile-menu-dialog"
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#071133]/55 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4, x: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4, x: '100%' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-[-20px_0_50px_-12px_rgba(7,17,51,0.35)]"
          >
            <div className="flex h-[72px] items-center justify-between border-b border-[#E5E7EB] px-5">
              <Logo onClick={onClose} />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#0B1F4B] transition-colors hover:bg-[#F3F7FF] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="space-y-1">
                {PRIMARY_NAV_ITEMS.map((item, idx) => {
                  const hasChildren = Boolean(item.children && item.children.length > 0);
                  const isExpanded = expandedGroup === item.id;
                  const isActive = item.exact
                    ? pathname === item.path
                    : hasChildren
                      ? item.children!.some(
                          (child) =>
                            pathname === child.path || pathname.startsWith(`${child.path}/`),
                        )
                      : pathname === item.path || pathname.startsWith(`${item.path}/`);

                  if (!hasChildren) {
                    return (
                      <motion.li
                        key={item.id}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: 0.08 + idx * 0.04,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        <Link
                          to={item.path}
                          onClick={onClose}
                          aria-current={isActive ? 'page' : undefined}
                          className={cn(
                            'flex min-h-[46px] items-center rounded-xl px-3.5 text-[0.96875rem] font-semibold transition-colors duration-200',
                            isActive
                              ? 'bg-[#F3F7FF] text-[#2563EB]'
                              : 'text-[#0B1F4B] hover:bg-[#F3F7FF]',
                          )}
                        >
                          {item.label}
                        </Link>
                      </motion.li>
                    );
                  }

                  return (
                    <motion.li
                      key={item.id}
                      initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08 + idx * 0.04,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-xl"
                    >
                      <button
                        type="button"
                        onClick={() => toggleGroup(item.id)}
                        aria-expanded={isExpanded}
                        className={cn(
                          'flex min-h-[46px] w-full items-center justify-between rounded-xl px-3.5 text-[0.96875rem] font-semibold transition-colors duration-200 cursor-pointer',
                          isActive
                            ? 'bg-[#F3F7FF] text-[#2563EB]'
                            : 'text-[#0B1F4B] hover:bg-[#F3F7FF]',
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-[#64748B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                            isExpanded && 'rotate-180 text-[#2563EB]',
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden pl-2 pt-1 pb-2 space-y-0.5"
                          >
                            {item.children!.map((subItem) => {
                              const Icon = getProgramIcon(subItem.icon);
                              const subActive = pathname === subItem.path;
                              const accent = getNavItemAccent(subItem.path, subItem.label);

                              return (
                                <li key={subItem.path}>
                                  <Link
                                    to={subItem.path}
                                    onClick={onClose}
                                    aria-current={subActive ? 'page' : undefined}
                                    className={cn(
                                      'flex min-h-[44px] items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                                      subActive
                                        ? cn(accent.cardBg, accent.textAccent, 'font-semibold')
                                        : 'text-[#334155] hover:bg-[#F5F9FF] hover:text-[#2563EB]',
                                    )}
                                  >
                                    <span
                                      className={cn(
                                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg',
                                        accent.iconBg,
                                        accent.iconText,
                                      )}
                                      aria-hidden="true"
                                    >
                                      <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <span>{subItem.label}</span>
                                  </Link>
                                </li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-[#E5E7EB] bg-[#F8FAFF] p-5 space-y-3">
              <Button to={WEBSITE_CONFIG.ctaPath} fullWidth onClick={onClose}>
                {WEBSITE_CONFIG.ctaLabel}
              </Button>
              <Link
                to="/contact"
                onClick={onClose}
                className="flex min-h-[42px] items-center justify-center rounded-lg text-sm font-semibold text-[#0B1F4B] transition-colors hover:text-[#2563EB]"
              >
                Contact Admissions & Partnerships
              </Link>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
