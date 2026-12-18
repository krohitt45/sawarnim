import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Container } from '../../ui/Container';
import { Button } from '../../ui/Button';
import { PREMIUM_EASE, getIsMobileViewport } from '../../../lib/motionVariants';
import { HeroRobotCanvas } from '../hero3d/HeroRobotCanvas';

export function HeroOption1() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = getIsMobileViewport();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const contentScrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.6]);

  const scaleDist = (px: number) => (isMobile ? Math.round(px * 0.35) : px);

  return (
    <section
      ref={sectionRef}
      className="relative flex items-start overflow-hidden border-b border-white/10 pt-[108px] pb-20 text-white sm:pt-[116px] sm:pb-16 lg:h-screen lg:min-h-[660px] lg:max-h-[820px] lg:items-center lg:pt-[62px] lg:pb-0"
      style={{
        background:
          'radial-gradient(circle at 75% 48%, rgba(124,58,237,0.28), transparent 46%), radial-gradient(circle at 18% 78%, rgba(37,99,235,0.22), transparent 44%), linear-gradient(135deg, #060318 0%, #0D0829 58%, #120B38 100%)',
      }}
    >
      {/* Subtle Futuristic Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167,139,250,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.25) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      {/* Ambient Cyan & Violet Glow Behind Robot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#06B6D4]/25 via-[#7C3AED]/25 to-[#EC4899]/20 blur-3xl lg:h-[420px] lg:w-[420px]"
      />

      <Container className="relative z-10">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: contentScrollScale, opacity: contentScrollOpacity }
          }
          className="grid grid-cols-1 items-center gap-8 sm:gap-8 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Side: Clean Minimalist Typography & CTAs (Starts 1.50s -> Completes 2.50s) */}
          <div className="lg:col-span-6 space-y-3 sm:space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-110), y: 24, rotate: -4 }}
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ duration: 0.45, delay: 1.5, ease: PREMIUM_EASE }}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E2E8F0] backdrop-blur-md"
            >
              <span className="text-[#A78BFA]" aria-hidden="true">
                ✦
              </span>
              <span>Future-Ready STEM &amp; Robotics</span>
            </motion.div>

            <h1 className="font-display text-[clamp(1.75rem,6.5vw,2.75rem)] font-extrabold leading-[1.24] tracking-[-0.01em] [word-spacing:0.06em] text-white sm:text-5xl sm:leading-[1.16] lg:text-[3.5rem] xl:text-[3.75rem]">
              <motion.span
                className="block origin-left text-white"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: scaleDist(-140), y: 30, rotate: -3.5, skewX: -5 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0, skewX: 0 }}
                transition={{ duration: 0.5, delay: 1.62, ease: PREMIUM_EASE }}
              >
                Where <span className="text-[#60A5FA]">Young Minds</span>
              </motion.span>
              <motion.span
                className="block origin-left text-white"
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: scaleDist(-140), y: 30, rotate: -3.5, skewX: -5 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: 0, skewX: 0 }}
                transition={{ duration: 0.5, delay: 1.74, ease: PREMIUM_EASE }}
              >
                Build Future{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-[#60A5FA]">Tech.</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 18"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full overflow-visible sm:-bottom-2 sm:h-3.5"
                  >
                    <defs>
                      <linearGradient id="tech-arc-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#A855F7" stopOpacity="0.45" />
                        <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.5" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 4 14 Q 60 2 116 12"
                      fill="none"
                      stroke="url(#tech-arc-grad)"
                      strokeWidth="5.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.span>
            </h1>

            <motion.p
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: scaleDist(-115), y: 26, rotate: -2.5 }
              }
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ duration: 0.48, delay: 1.88, ease: PREMIUM_EASE }}
              className="!mt-8 max-w-lg text-[13px] leading-relaxed text-[#94A3B8] sm:!mt-[36px] sm:text-base"
            >
              Hands-on Coding, Robotics &amp; AI for Classes 6–12.
              <br />
              Turning curiosity into real-world innovation.
            </motion.p>

            <motion.div
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, x: scaleDist(-95), y: 26, rotate: -2 }
              }
              animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }}
              transition={{ duration: 0.48, delay: 2.02, ease: PREMIUM_EASE }}
              className="!mt-3 flex flex-wrap items-center gap-3.5 sm:!mt-4"
            >
              <Button
                to="/programs"
                variant="dark-primary"
                size="lg"
                className="rounded-lg bg-white px-5 py-2.5 text-xs font-bold tracking-wide text-[#0F172A] shadow-[0_10px_30px_-8px_rgba(255,255,255,0.45)] hover:bg-[#E2E8F0] sm:px-6 sm:py-3"
              >
                Explore Programs
              </Button>
            </motion.div>
          </div>

          {/* Right Side: Interactive Futuristic 3D Robot (Step 1: Completes at 2.0s) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.3, y: 44 }}
            animate={{ opacity: 1, scale: [0.3, 1.04, 1], y: 0 }}
            transition={{ duration: 1.9, delay: 0.1, ease: PREMIUM_EASE }}
            className="relative h-[clamp(220px,35vh,330px)] w-full sm:h-[380px] lg:col-span-6 lg:h-[520px]"
          >
            <HeroRobotCanvas prefersReducedMotion={prefersReducedMotion} />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
