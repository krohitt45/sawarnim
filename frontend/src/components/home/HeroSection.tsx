import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown, GraduationCap, Layers, MonitorSmartphone } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { HeroEcosystem } from './HeroEcosystem';
import { PREMIUM_EASE, getIsMobileViewport } from '../../lib/motionVariants';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = getIsMobileViewport();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const blobLeftY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const blobRightY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  const scaleDist = (px: number) => (isMobile ? Math.round(px * 0.35) : px);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#EEF4FF] via-[#F5EEFF] to-[#ECFEFF] pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      {/* Rich Multi-Color Aurora Gradient Blobs with Subtle Scroll Parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: blobLeftY }}
        className="pointer-events-none absolute -left-24 -top-20 h-96 w-96 rounded-full bg-[#2563EB]/16 blur-3xl swarnim-orb-glow"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: blobRightY }}
        className="pointer-events-none absolute right-0 -top-16 h-[420px] w-[420px] rounded-full bg-[#7C3AED]/18 blur-3xl swarnim-orb-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#06B6D4]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-1/4 h-72 w-72 rounded-full bg-[#EC4899]/10 blur-3xl"
      />
      {/* Background Dot Matrix Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(37, 99, 235, 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Coordinated Directional Entrance */}
          <div className="lg:col-span-6 space-y-6">
            {/* 1. Eyebrow badge from left (-100px) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-100) }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: PREMIUM_EASE }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7C3AED]/25 bg-white/85 px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#2563EB] shadow-xs backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#EC4899] animate-pulse" aria-hidden="true" />
                TECHNOLOGY EDUCATION FOR THE NEXT GENERATION
              </span>
            </motion.div>

            {/* 2. Main heading line by line from left (-120px) */}
            <h1 className="type-display text-[#0F172A]">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.72, delay: 0.28, ease: PREMIUM_EASE }}
              >
                Don&apos;t Just Learn
              </motion.span>
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.72, delay: 0.44, ease: PREMIUM_EASE }}
              >
                Technology.{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] bg-clip-text text-transparent swarnim-gradient-animate">
                    Build It.
                  </span>
                  <svg
                    viewBox="0 0 180 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <defs>
                      <linearGradient id="hero-underline-grad" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="55%" stopColor="#7C3AED" />
                        <stop offset="100%" stopColor="#06B6D4" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M3 8.5C46 2.8 118 2.2 177 7.2"
                      stroke="url(#hero-underline-grad)"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.75, delay: 0.78, ease: PREMIUM_EASE }}
                    />
                  </svg>
                </span>
              </motion.span>
            </h1>

            {/* 3. Description from left (-80px) & slightly below */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-80), y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.68, delay: 0.68, ease: PREMIUM_EASE }}
              className="type-body-lg max-w-[36rem]"
            >
              From computer fundamentals and coding to robotics, electronics and artificial
              intelligence, we empower students from Classes 6–12 to explore technology, build
              real-world projects and develop skills for the future.
            </motion.p>

            {/* 4 & 5. Primary CTA (bottom-left + scale) & Secondary CTA (left, slight delay) */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-48), y: 24, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{ duration: 0.62, delay: 0.96, ease: PREMIUM_EASE }}
              >
                <Button to="/programs" size="lg">
                  <span>Explore Our Programs</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </Button>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-60), y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 1.12, ease: PREMIUM_EASE }}
              >
                <Button to="/book-demo" variant="secondary" size="lg">
                  Book a Free Demo
                </Button>
              </motion.div>
            </div>

            {/* 6. Student information badges sequentially from bottom-left */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-[#2563EB]/15 pt-5 text-xs font-semibold sm:text-sm">
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-36), y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.55, delay: 1.28, ease: PREMIUM_EASE }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2563EB]/20 bg-white/85 px-3 py-1.5 text-[#1D4ED8] shadow-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
              >
                <GraduationCap className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>For Students</span>
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-36), y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.55, delay: 1.4, ease: PREMIUM_EASE }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/20 bg-white/85 px-3 py-1.5 text-[#6D28D9] shadow-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Layers className="h-4 w-4 text-[#7C3AED]" aria-hidden="true" />
                <span>Classes 6–12</span>
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-36), y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.55, delay: 1.52, ease: PREMIUM_EASE }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#06B6D4]/25 bg-white/85 px-3 py-1.5 text-[#0E7490] shadow-xs whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5"
              >
                <MonitorSmartphone className="h-4 w-4 text-[#06B6D4]" aria-hidden="true" />
                <span>Online &amp; Offline Learning</span>
              </motion.span>
            </div>
          </div>

          {/* Right Side: Interactive Animated Technology Ecosystem */}
          <div className="lg:col-span-6">
            <HeroEcosystem />
          </div>
        </div>

        {/* 7-10s Transition to Exploration: Animated Scroll Cue */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 hidden sm:flex justify-center"
        >
          <a
            href="#value-strip"
            className="group inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#475569] shadow-xs backdrop-blur-sm transition-colors hover:border-[#2563EB]/45 hover:text-[#2563EB]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 3.5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              aria-hidden="true"
            >
              <ChevronDown className="h-3.5 w-3.5 text-[#2563EB]" />
            </motion.span>
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
