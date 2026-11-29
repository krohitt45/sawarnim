import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { getProgramIcon } from '../../lib/icons';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { TechnologyIllustration } from './TechnologyIllustration';

interface ProgramHeroProps {
  program: ProgramDetailData;
}

export function ProgramHero({ program }: ProgramHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = getProgramIcon(program.icon);

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.38, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#F3F7FF] via-[#F8FAFF] to-white py-12 sm:py-16 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'radial-gradient(rgba(37, 99, 235, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 75% 75% at 75% 25%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 75% 25%, black 25%, transparent 100%)',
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
              className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#2563EB]"
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{program.name}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#64748B]">{program.gradeRange}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                ·
              </span>
              <span className="text-[#64748B]">{program.level}</span>
            </motion.div>

            <motion.h1 {...reveal(0.06)} className="type-display text-[#0B1F4B]">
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
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/programs" variant="secondary" size="lg">
                Explore Other Programs
              </Button>
            </motion.div>
          </div>

          <motion.div {...reveal(0.14)} className="lg:col-span-6">
            <TechnologyIllustration variant={program.visualVariant} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
