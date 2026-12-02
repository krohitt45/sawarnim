import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { BreadcrumbItem } from '../../types';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { FloatingElement } from '../animations/FloatingElement';

interface SchoolsHeroProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  headline: string;
  subheading: string;
  primaryCtaLabel: string;
  primaryCtaPath: string;
  secondaryCtaLabel?: string;
  secondaryCtaPath?: string;
  metadata?: string[];
  image: string;
  imageAlt: string;
  imageCaptionTitle?: string;
  imageCaptionDetail?: string;
}

export function SchoolsHero({
  breadcrumbs,
  eyebrow,
  headline,
  subheading,
  primaryCtaLabel,
  primaryCtaPath,
  secondaryCtaLabel,
  secondaryCtaPath,
  metadata,
  image,
  imageAlt,
  imageCaptionTitle,
  imageCaptionDetail,
}: SchoolsHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#F0FDF4] via-[#ECFEFF] to-[#EEF4FF] pb-16 pt-8 sm:pb-20 lg:pb-24 lg:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#10B981]/16 blur-3xl swarnim-orb-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -top-12 h-96 w-96 rounded-full bg-[#06B6D4]/16 blur-3xl swarnim-orb-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-[#2563EB]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(16, 185, 129, 0.22) 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative space-y-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center space-y-6 lg:col-span-6"
          >
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#059669] shadow-xs backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#10B981] to-[#06B6D4] animate-pulse" aria-hidden="true" />
                {eyebrow}
              </span>
              <h1
                className="font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.09]"
                style={{ textWrap: 'balance' }}
              >
                {headline}
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              {subheading}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button to={primaryCtaPath} size="lg">
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              {secondaryCtaLabel && secondaryCtaPath && (
                <Button to={secondaryCtaPath} variant="secondary" size="lg">
                  <span>{secondaryCtaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              )}
            </div>

            {metadata && metadata.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#DCE8FF] pt-5 text-xs font-medium text-[#64748B]">
                {metadata.map((item, index) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Framed Institutional Visual */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <FloatingElement amplitude={8} duration={6.5}>
              <div className="overflow-hidden rounded-3xl border border-[#10B981]/25 bg-white p-3 shadow-[0_24px_55px_-28px_rgba(16,185,129,0.28)] sm:p-4">
                <MediaFrame
                  src={image}
                  alt={imageAlt}
                  fallbackTitle={imageCaptionTitle ?? headline}
                  aspectClassName="aspect-[4/3]"
                  priority
                />
                {(imageCaptionTitle || imageCaptionDetail) && (
                  <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs">
                    {imageCaptionTitle && (
                      <span className="font-semibold text-[#0F172A]">{imageCaptionTitle}</span>
                    )}
                    {imageCaptionDetail && (
                      <span className="text-[#64748B]">{imageCaptionDetail}</span>
                    )}
                  </div>
                )}
              </div>
            </FloatingElement>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
