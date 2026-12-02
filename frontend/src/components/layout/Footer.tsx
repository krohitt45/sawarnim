import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_COLUMNS } from '../../data/navigation';
import { WEBSITE_CONFIG } from '../../data/website';
import { Container } from '../ui/Container';
import { Logo } from '../ui/Logo';

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case 'Instagram':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    default:
      return (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
  }
}

function getSocialHoverClass(name: string) {
  switch (name) {
    case 'Instagram':
      return 'hover:border-[#EC4899]/60 hover:bg-gradient-to-br hover:from-[#F97316] hover:to-[#EC4899] hover:shadow-[0_6px_16px_-4px_rgba(236,72,153,0.5)]';
    case 'YouTube':
      return 'hover:border-[#F97316]/60 hover:bg-gradient-to-br hover:from-[#EF4444] hover:to-[#F97316] hover:shadow-[0_6px_16px_-4px_rgba(239,68,68,0.5)]';
    case 'LinkedIn':
      return 'hover:border-[#06B6D4]/60 hover:bg-gradient-to-br hover:from-[#2563EB] hover:to-[#06B6D4] hover:shadow-[0_6px_16px_-4px_rgba(6,182,212,0.5)]';
    default:
      return 'hover:border-[#7C3AED]/60 hover:bg-gradient-to-br hover:from-[#2563EB] hover:to-[#7C3AED] hover:shadow-[0_6px_16px_-4px_rgba(124,58,237,0.5)]';
  }
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0F172A] text-slate-300 border-t border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-56 w-56 rounded-full bg-[#2563EB]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-56 w-56 rounded-full bg-[#7C3AED]/12 blur-3xl"
      />

      <Container className="relative py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity & Social */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <Logo tone="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {WEBSITE_CONFIG.footerDescription}
            </p>
            <p className="text-xs font-semibold tracking-wide text-[#22D3EE]">
              {WEBSITE_CONFIG.secondaryTagline}
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {WEBSITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${WEBSITE_CONFIG.brandName} on ${social.name}`}
                  title={`${social.name} (${social.handle})`}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:text-white ${getSocialHoverClass(social.name)}`}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns from Centralized Navigation */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading} className="lg:col-span-2">
              <h2 className="font-display text-sm font-bold tracking-wide text-white">
                {column.heading}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="inline-flex items-center gap-1 text-sm text-slate-300 transition-colors duration-200 hover:text-[#60A5FA]"
                    >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Learning Modes Quick Links + Bottom Bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">{WEBSITE_CONFIG.copyrightText}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <Link
              to="/online-learning"
              className="group inline-flex items-center gap-1 transition-colors hover:text-[#22D3EE]"
            >
              <span>Online Learning</span>
              <ArrowUpRight className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            <Link
              to="/offline-learning"
              className="group inline-flex items-center gap-1 transition-colors hover:text-[#22D3EE]"
            >
              <span>Offline Learning</span>
              <ArrowUpRight className="h-3 w-3 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </Link>
            {WEBSITE_CONFIG.legalLinks.map((legal) => (
              <Link
                key={legal.path}
                to={legal.path}
                className="transition-colors hover:text-white"
              >
                {legal.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
