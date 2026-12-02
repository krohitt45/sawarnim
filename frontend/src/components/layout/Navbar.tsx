import { useCallback, useState } from 'react';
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

  const handleCloseMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          isScrolled
            ? 'border-b border-[#E2E8F0]/90 bg-white/90 backdrop-blur-md shadow-[0_10px_30px_-18px_rgba(37,99,235,0.22)]'
            : 'border-b border-transparent bg-white/95 backdrop-blur-sm',
        )}
      >
        <Container size="wide" className="flex h-[72px] items-center justify-between gap-4 xl:gap-8">
          {/* Zone 1: Modular Brand Wordmark */}
          <Logo />

          {/* Zone 2: Desktop Single-Line Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {PRIMARY_NAV_ITEMS.map((item) =>
              item.children && item.children.length > 0 ? (
                <NavDropdown
                  key={item.id}
                  item={item}
                  linkParentDirectly={
                    item.id === 'programs' || item.id === 'schools' || item.id === 'students'
                  }
                />
              ) : (
                <NavItem
                  key={item.id}
                  label={item.label}
                  path={item.path}
                  exact={item.exact}
                />
              ),
            )}
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden lg:block">
              <Button to={WEBSITE_CONFIG.ctaPath} size="sm">
                {WEBSITE_CONFIG.ctaLabel}
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#0B1F4B] transition-colors hover:bg-[#F3F7FF] hover:border-[#2563EB]/30 lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={mobileMenuOpen} onClose={handleCloseMobileMenu} />
    </>
  );
}
