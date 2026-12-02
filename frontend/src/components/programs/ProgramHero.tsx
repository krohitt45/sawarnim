import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { getProgramIcon } from '../../lib/icons';
import { getProgramAccent } from '../../lib/themeAccents';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { FloatingElement } from '../animations/FloatingElement';
import { TechnologyIllustration } from './TechnologyIllustration';

interface ProgramHeroProps {
  program: ProgramDetailData;
}

export function ProgramHero({ program }: ProgramHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = getProgramIcon(program.icon);
  const accent = getProgramAccent(program.slug);

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#EEF4FF] via-[#F5EEFF] to-[#ECFEFF] py-12 sm:py-16 lg:py-20">
      {/* Multi-color Aurora Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#2563EB]/14 blur-3xl swarnim-orb-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -top-12 h-96 w-96 rounded-full bg-[#7C3AED]/16 blur-3xl swarnim-orb-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-1/3 h-72 w-72 rounded-full bg-[#06B6D4]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(37, 99, 235, 0.15) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative z-10">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Programs', path: '/programs' },
            { label: program.name },
          ]}
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-5">
            <motion.div
              {...reveal(0)}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#7C3AED]/20 bg-white/85 px-3.5 py-1.5 text-xs font-semibold tracking-wide shadow-xs backdrop-blur-sm"
            >
              <span className={`flex h-6 w-6 items-center justify-center rounded-full ${accent.iconBg} ${accent.iconText}`}>
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
              <span className={accent.textAccent}>{program.name}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#475569]">{program.gradeRange}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#475569]">{program.level}</span>
            </motion.div>

            <motion.h1 {...reveal(0.06)} className="type-display text-[#0F172A]">
              {program.heroHeadline}
            </motion.h1>

            <motion.p {...reveal(0.12)} className="type-body-lg max-w-xl">
              {program.heroDescription}
            </motion.p>

            <motion.div
              {...reveal(0.18)}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Button to="/enroll" size="lg">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
              <Button to="/programs" variant="secondary" size="lg">
                Explore Other Programs
              </Button>
            </motion.div>
          </div>

          <motion.div {...reveal(0.14)} className="lg:col-span-6">
            <FloatingElement amplitude={8} duration={6}>
              <TechnologyIllustration variant={program.visualVariant} />
            </FloatingElement>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
