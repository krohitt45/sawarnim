import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { HeroEcosystem } from './HeroEcosystem';
import { PREMIUM_EASE, getIsMobileViewport } from '../../lib/motionVariants';
import roboticHandHeroImg from '../../assets/images/hero_robotic_hand.jpg';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = getIsMobileViewport();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const visualScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const scaleDist = (px: number) => (isMobile ? Math.round(px * 0.35) : px);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#1E3A8A]/40 bg-gradient-to-br from-[#071542] via-[#0E2773] to-[#1D1B6B] pt-12 pb-14 text-white sm:pt-16 sm:pb-18 lg:min-h-[620px] lg:pt-20 lg:pb-20"
    >
      {/* Ambient Royal-Blue & Electric-Violet Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[440px] w-[440px] rounded-full bg-[#2563EB]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-[#7C3AED]/25 blur-3xl"
      />

      {/* Stage 1 (0.1s–1.2s): Robotic Hand Enters From Right With Zoom Effect */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, x: 180, y: 40, scale: 0.78 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 1.15, delay: 0.12, ease: PREMIUM_EASE }}
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 hidden sm:block"
      >
        <img
          src={roboticHandHeroImg}
          alt=""
          className="h-full w-full object-cover object-right-bottom select-none"
          style={{
            maskImage:
              'linear-gradient(to top, rgba(0,0,0,1) 46%, rgba(0,0,0,0.88) 58%, rgba(0,0,0,0) 72%)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,1) 46%, rgba(0,0,0,0.88) 58%, rgba(0,0,0,0) 72%)',
          }}
        />
        {/* Left-to-Right Royal-Blue Contrast Scrim for Razor-Sharp Typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071542]/95 via-[#0E2773]/60 to-transparent" />
      </motion.div>

      {/* Subtle Dot-Matrix Accent Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 bottom-20 hidden h-28 w-28 opacity-45 lg:block"
        style={{
          backgroundImage: 'radial-gradient(rgba(186, 230, 253, 0.75) 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Coordinated Directional Entrance */}
          <motion.div
            initial={prefersReducedMotion ? false : { scale: 0.94 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.1, ease: PREMIUM_EASE }}
            className="lg:col-span-6 space-y-6"
          >
            {/* 1. Eyebrow badge from left (-100px) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-100) }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: PREMIUM_EASE }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/35 bg-white/10 px-3.5 py-1.5 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[#67E8F9] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#22D3EE] animate-pulse" aria-hidden="true" />
                TECHNOLOGY EDUCATION FOR THE NEXT GENERATION
              </span>
            </motion.div>

            {/* 2. Main heading line by line from left (-120px) */}
            <h1 className="type-display text-white">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.0, delay: 0.4, ease: PREMIUM_EASE }}
              >
                Don&apos;t Just Learn
              </motion.span>
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 14 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 1.0, delay: 0.65, ease: PREMIUM_EASE }}
              >
                Technology.{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 inline-block rounded-lg bg-gradient-to-r from-[#7C3AED]/90 via-[#6366F1]/85 to-[#06B6D4]/85 px-2.5 py-0.5 text-white shadow-[0_8px_24px_-6px_rgba(124,58,237,0.55)]">
                    Build It.
                  </span>
                </span>
              </motion.span>
            </h1>

            {/* 3. Description from left (-80px) & slightly below */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-80), y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.95, delay: 0.95, ease: PREMIUM_EASE }}
              className="type-body-lg max-w-[36rem] text-blue-100/90"
            >
              From computer fundamentals and coding to robotics, electronics and artificial
              intelligence, we empower students from Classes 6–12 to explore technology, build
              real-world projects and develop skills for the future.
            </motion.p>

            {/* 4 & 5. Pill CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-48), y: 24, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 1.35, ease: PREMIUM_EASE }}
              >
                <Button
                  to="/programs"
                  variant="dark-primary"
                  size="lg"
                  className="rounded-full px-7 shadow-[0_10px_28px_-6px_rgba(6,182,212,0.55)]"
                >
                  <span>Explore Our Programs</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
                </Button>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-60), y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.85, delay: 1.55, ease: PREMIUM_EASE }}
              >
                <Button
                  to="/book-demo"
                  variant="dark-secondary"
                  size="lg"
                  className="rounded-full border-[#22D3EE]/70 px-7 hover:border-[#22D3EE] hover:bg-[#06B6D4]/20"
                >
                  Book a Free Demo
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side: Universe Orbital Core + Floating STEM Cards */}
          <motion.div
            style={prefersReducedMotion ? undefined : { scale: visualScrollScale }}
            className="lg:col-span-6"
          >
            <HeroEcosystem />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
