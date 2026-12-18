import { useCallback, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Menu } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { WEBSITE_CONFIG } from '../../data/website';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { cn } from '../../lib/cn';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';
import { NavItem } from '../navigation/NavItem';
import { NavDropdown } from '../navigation/NavDropdown';
import { MobileMenu } from './MobileMenu';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isScrolled = useScrollPosition(12);
  const prefersReducedMotion = useReducedMotion();
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const baseNavDelay = isHome ? 2.5 : 0.05;

  const handleCloseMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <>
      <header
        className={cn(
          isHome ? 'fixed top-0 left-0 right-0 z-40 w-full' : 'sticky top-0 z-40 w-full',
          'transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isScrolled
            ? 'border-b border-white/15 bg-[#090C2C]/95 backdrop-blur-md shadow-[0_12px_30px_-16px_rgba(6,182,212,0.3)]'
            : isHome
              ? 'border-b border-transparent bg-transparent'
              : 'border-b border-white/10 bg-[#080B29]/95 backdrop-blur-md',
        )}
      >
        <Container size="wide" className="flex h-[62px] items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Modular Brand Wordmark (Direct Top-Slide) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: baseNavDelay, ease: [0.22, 1, 0.36, 1] }}
          >
            <Logo tone="dark" />
          </motion.div>

          {/* Zone 2: Desktop Single-Line Primary Navigation (Direct Top-Slide) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {PRIMARY_NAV_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: -36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: baseNavDelay + 0.05 + idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {item.children && item.children.length > 0 ? (
                  <NavDropdown
                    item={item}
                    tone="dark"
                    linkParentDirectly={
                      item.id === 'programs' || item.id === 'schools' || item.id === 'students'
                    }
                  />
                ) : (
                  <NavItem
                    label={item.label}
                    path={item.path}
                    exact={item.exact}
                    tone="dark"
                  />
                )}
              </motion.div>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Hamburger (Direct Top-Slide) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: baseNavDelay + 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 shrink-0"
          >
            <div className="hidden lg:block">
              <Button to={WEBSITE_CONFIG.ctaPath} variant="dark-primary" size="sm" className="rounded-full px-5">
                {WEBSITE_CONFIG.ctaLabel}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        </Container>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={handleCloseMobileMenu} />
    </>
  );
}
