import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, GraduationCap, Layers, MonitorSmartphone } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { HeroEcosystem } from './HeroEcosystem';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.42, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#F3F7FF] via-[#F8FAFF] to-white pt-10 pb-14 sm:pt-14 sm:pb-18 lg:pt-16 lg:pb-22">
      {/* Background Dot Matrix Pattern (Matching Programs page) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(37, 99, 235, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Staggered Brand Proposition & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              {...itemMotion(0)}
              className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#2563EB]"
            >
              TECHNOLOGY EDUCATION FOR THE NEXT GENERATION
            </motion.p>

            <motion.h1 {...itemMotion(0.07)} className="type-display text-[#0B1F4B]">
              Don&apos;t Just Learn Technology.{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#1D4ED8] bg-clip-text text-transparent">
                  Build It.
                </span>
                <svg
                  viewBox="0 0 180 12"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                >
                  <motion.path
                    d="M3 8.5C46 2.8 118 2.2 177 7.2"
                    stroke="#2563EB"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p {...itemMotion(0.14)} className="type-body-lg max-w-[36rem]">
              From computer fundamentals and coding to robotics, electronics and artificial
              intelligence, we empower students from Classes 6–12 to explore technology, build
              real-world projects and develop skills for the future.
            </motion.p>

            <motion.div
              {...itemMotion(0.21)}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button to="/programs" size="lg">
                <span>Explore Our Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/book-demo" variant="secondary" size="lg">
                Book a Free Demo
              </Button>
            </motion.div>

            <motion.div
              {...itemMotion(0.28)}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#E5E7EB] pt-5 text-xs font-medium text-[#64748B] sm:text-sm"
            >
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <GraduationCap className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>For Students</span>
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Classes 6–12</span>
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1]">
                |
              </span>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <MonitorSmartphone className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Online &amp; Offline Learning</span>
              </span>
            </motion.div>
          </div>

          {/* Right Side: Interactive Animated Technology Ecosystem */}
          <motion.div
            {...itemMotion(0.16)}
            className="lg:col-span-6"
          >
            <HeroEcosystem />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
