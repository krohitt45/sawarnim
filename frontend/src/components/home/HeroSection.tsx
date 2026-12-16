import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { PREMIUM_EASE, getIsMobileViewport } from '../../lib/motionVariants';
import roboticHandImg from '../../assets/images/hero_robotic_hand_isolated.jpg';

function OrbitingAtomVisual({
  idPrefix,
  prefersReducedMotion,
}: {
  idPrefix: string;
  prefersReducedMotion: boolean | null;
}) {
  return (
    <div className="relative h-full w-full">
      {/* Cosmic Glow Aura Behind Center Sphere */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.45, 0.85, 0.45], scale: [0.92, 1.1, 0.92] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-12 rounded-full bg-gradient-to-tr from-[#06B6D4]/45 via-[#3B82F6]/35 to-[#EC4899]/35 blur-3xl"
      />

      <svg viewBox="0 0 240 240" className="relative h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`${idPrefix}-core`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="28%" stopColor="#BAE6FD" />
            <stop offset="58%" stopColor="#06B6D4" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#2563EB" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${idPrefix}-cyan`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.98" />
          </linearGradient>
          <linearGradient id={`${idPrefix}-violet`} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.98" />
            <stop offset="50%" stopColor="#A855F7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.98" />
          </linearGradient>
        </defs>

        {/* Glowing Center Plasma Sphere */}
        <circle cx="120" cy="120" r="46" fill={`url(#${idPrefix}-core)`} />
        <motion.circle
          cx="120"
          cy="120"
          r="20"
          fill="#E0F2FE"
          animate={
            prefersReducedMotion
              ? undefined
              : { r: [18, 22, 18], opacity: [0.85, 1, 0.85] }
          }
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Slowly Rotating Outer Ring Around the Sphere */}
        <motion.circle
          cx="120"
          cy="120"
          r="52"
          fill="none"
          stroke="#67E8F9"
          strokeWidth="1.3"
          strokeOpacity="0.55"
          strokeDasharray="10 8"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '120px 120px' }}
        />

        {/* Rotating Inner Circle Ring */}
        <motion.circle
          cx="120"
          cy="120"
          r="34"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeOpacity="0.72"
          strokeDasharray="16 10 6 10"
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '120px 120px' }}
        />

        {/* Orbit Ring 1 (+31deg) — Flowing Cyan Streak + Orbiting Light Comet */}
        <g transform="rotate(31 120 120)">
          <ellipse
            cx="120"
            cy="120"
            rx="108"
            ry="40"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeOpacity="0.3"
          />
          <motion.ellipse
            cx="120"
            cy="120"
            rx="108"
            ry="40"
            fill="none"
            stroke={`url(#${idPrefix}-cyan)`}
            strokeWidth="2.8"
            strokeDasharray="65 40 30 40"
            animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -175] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
          />
          {!prefersReducedMotion && (
            <circle r="4.6" fill="#67E8F9">
              <animateMotion
                dur="4.5s"
                repeatCount="indefinite"
                path="M 12 120 A 108 40 0 1 0 228 120 A 108 40 0 1 0 12 120"
              />
            </circle>
          )}
        </g>

        {/* Orbit Ring 2 (-31deg) — Flowing Violet Streak + Orbiting Light Comet */}
        <g transform="rotate(-31 120 120)">
          <ellipse
            cx="120"
            cy="120"
            rx="108"
            ry="40"
            fill="none"
            stroke="#C084FC"
            strokeWidth="1.4"
            strokeOpacity="0.3"
          />
          <motion.ellipse
            cx="120"
            cy="120"
            rx="108"
            ry="40"
            fill="none"
            stroke={`url(#${idPrefix}-violet)`}
            strokeWidth="2.8"
            strokeDasharray="65 40 30 40"
            animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, 175] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'linear' }}
          />
          {!prefersReducedMotion && (
            <circle r="4.4" fill="#F472B6">
              <animateMotion
                dur="5.2s"
                repeatCount="indefinite"
                path="M 228 120 A 108 40 0 1 1 12 120 A 108 40 0 1 1 228 120"
              />
            </circle>
          )}
        </g>
      </svg>
    </div>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const isMobile = getIsMobileViewport();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const bgScrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const contentScrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.55]);

  const scaleDist = (px: number) => (isMobile ? Math.round(px * 0.35) : px);

  return (
    /* Step 1 (0.0s): Pure CSS Royal-Blue Gradient Background (No Background Image) */
    <section
      ref={sectionRef}
      className="relative flex min-h-[540px] items-center overflow-hidden border-b border-[#1E40AF]/40 bg-gradient-to-br from-[#0B226E] via-[#1540B5] to-[#1D3B96] py-12 text-white sm:py-16 lg:h-[calc(100vh-62px)] lg:max-h-[680px] lg:py-0"
    >
      {/* Subtle Pure-CSS Atmospheric Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#2563EB]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 -top-20 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-3xl"
      />

      {/* Step 2 (0.15s–1.15s): Massive Standalone Robotic Hand Spanning Right-to-Left Across Center */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, x: 240, y: 40, scale: 0.85 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: PREMIUM_EASE }}
        style={prefersReducedMotion ? undefined : { y: bgParallaxY, scale: bgScrollScale }}
        className="pointer-events-none absolute -bottom-8 -right-4 hidden w-[128vw] max-w-none justify-end sm:flex lg:-bottom-12 lg:-right-6 lg:w-[112vw] xl:w-[105vw]"
      >
        <motion.img
          src={roboticHandImg}
          alt=""
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-3, 3, -3] }
          }
          transition={{ duration: 6.5, delay: 1.3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-auto w-full object-contain object-right-bottom mix-blend-screen select-none"
        />
      </motion.div>

      {/* Step 3 (1.05s–1.85s): Separate Universe / Orbital Atom Circle Pops In Above the Hand */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -55, scale: 0.25 }}
        animate={{ opacity: 1, y: 0, scale: [0.25, 1.08, 1] }}
        transition={{ duration: 0.85, delay: 1.05, ease: PREMIUM_EASE }}
        className="pointer-events-none absolute left-1/2 top-[40%] hidden h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 sm:block lg:h-[480px] lg:w-[480px]"
      >
        <OrbitingAtomVisual idPrefix="hero-desktop" prefersReducedMotion={prefersReducedMotion} />
      </motion.div>

      {/* White Dot-Matrix Grid Accent on Right */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 0.55 }}
        transition={{ duration: 0.7, delay: 2.1, ease: PREMIUM_EASE }}
        className="pointer-events-none absolute right-8 bottom-14 hidden h-28 w-28 lg:block"
        style={{
          backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.85) 1.6px, transparent 1.6px)',
          backgroundSize: '12px 12px',
        }}
      />

      {/* Right Mini Card */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 40, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, delay: 2.25, ease: PREMIUM_EASE }}
        className="pointer-events-none absolute right-10 top-[34%] z-20 hidden w-48 rounded-2xl border border-white/60 bg-white/95 p-3.5 text-[#0F172A] shadow-[0_20px_44px_-14px_rgba(9,25,77,0.55)] backdrop-blur-md xl:block"
      >
        <p className="text-[11px] font-bold text-[#0F172A]">Qualified Instructor</p>
        <div className="mt-2.5 space-y-2">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
            </span>
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-[#2563EB]" />
              <div className="h-1.5 w-2/3 rounded-full bg-[#CBD5E1]" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white font-mono text-[9px] font-bold">
              6-12
            </span>
            <div className="flex-1 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-[#7C3AED]" />
              <div className="h-1.5 w-3/4 rounded-full bg-[#CBD5E1]" />
            </div>
          </div>
        </div>
      </motion.div>

      <Container className="relative z-10">
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { scale: contentScrollScale, opacity: contentScrollOpacity }
          }
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          {/* Step 4 (1.75s–2.45s): Left-Side Text Content & Pill Buttons */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_20px_rgba(9,25,77,0.45)] sm:text-5xl lg:text-[3.75rem]">
              <motion.span
                className="relative inline-block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.75, delay: 1.7, ease: PREMIUM_EASE }}
              >
                <span className="relative z-10">Future Innovation</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 h-3.5 rounded-sm bg-[#8B5CF6]/85 -z-0"
                />
              </motion.span>
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.75, delay: 1.88, ease: PREMIUM_EASE }}
              >
                of Disruptive
              </motion.span>
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-120), y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.75, delay: 2.05, ease: PREMIUM_EASE }}
              >
                Technology
              </motion.span>
            </h1>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-60), y: 16 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 2.22, ease: PREMIUM_EASE }}
              >
                <Button
                  to="/about"
                  variant="dark-secondary"
                  size="lg"
                  className="rounded-full border-[#22D3EE]/80 bg-[#0B2266]/35 px-8 text-xs font-bold uppercase tracking-widest backdrop-blur-sm hover:border-[#67E8F9] hover:bg-[#06B6D4]/20"
                >
                  ABOUT US
                </Button>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: scaleDist(-48), y: 20, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{ duration: 0.7, delay: 2.38, ease: PREMIUM_EASE }}
              >
                <Button
                  to="/book-demo"
                  variant="dark-primary"
                  size="lg"
                  className="rounded-full bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-8 text-xs font-bold uppercase tracking-widest text-[#06204A] shadow-[0_10px_28px_-6px_rgba(34,211,238,0.65)] hover:from-[#22D3EE] hover:to-[#67E8F9]"
                >
                  WORK WITH US
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Mobile: Separate Hand Entrance + Separate Orbital Atom Pop (< 640px) */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#0E2B85] to-[#091C5A] pt-6 shadow-[0_20px_44px_-20px_rgba(7,21,66,0.75)] sm:hidden">
            <motion.img
              src={roboticHandImg}
              alt="Futuristic robotic hand cradling glowing cyan and violet orbital energy core"
              initial={prefersReducedMotion ? false : { opacity: 0, x: 40, scale: 0.88 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: PREMIUM_EASE }}
              className="h-60 w-full object-cover object-right-bottom mix-blend-screen"
            />
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -35, scale: 0.3 }}
              animate={{ opacity: 1, y: 0, scale: [0.3, 1.08, 1] }}
              transition={{ duration: 0.8, delay: 0.95, ease: PREMIUM_EASE }}
              className="pointer-events-none absolute left-1/2 top-[34%] h-44 w-44 -translate-x-1/2 -translate-y-1/2"
            >
              <OrbitingAtomVisual idPrefix="hero-mobile" prefersReducedMotion={prefersReducedMotion} />
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
