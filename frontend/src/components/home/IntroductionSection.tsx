import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { WEBSITE_CONFIG } from '../../data/website';

export function IntroductionSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 0.98]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/10 py-16 text-white sm:py-20 lg:py-24"
      style={{
        background:
          'radial-gradient(circle at 80% 45%, rgba(124,58,237,0.22), transparent 45%), radial-gradient(circle at 15% 25%, rgba(37,99,235,0.16), transparent 45%), linear-gradient(180deg, #120C34 0%, #090624 100%)',
      }}
    >
      {/* Subtle Futuristic Grid Matching Hero & Value Strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167,139,250,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.25) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="left" className="flex flex-col justify-center lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 type-label text-[#60A5FA]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A855F7]"
                aria-hidden="true"
              />
              About Swarnim Inotecs
            </p>
            <h2 className="type-h2 text-white">
              Technology Is Changing the World.{' '}
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#A78BFA] to-[#22D3EE] bg-clip-text text-transparent">
                Students Should Learn to Build It.
              </span>
            </h2>
            <p className="type-body-lg text-[#CBD5E1]">
              Technology is becoming part of every industry. We believe students should not only
              use technology but also understand it, experiment with it and create solutions of
              their own.
            </p>
            <p className="type-body text-[#94A3B8]">
              Swarnim Inotecs is a modern technology education startup guiding learners in Classes
              6–12 through structured software engineering, hardware prototyping, robotics, and
              artificial intelligence in an active builder-first environment.
            </p>

            <div className="pt-2">
              <Button
                to="/about"
                variant="dark-secondary"
                size="md"
                className="rounded-full border-[#38BDF8]/40 bg-white/[0.06] text-white backdrop-blur-md hover:border-[#67E8F9] hover:bg-[#06B6D4]/20"
              >
                <span>Discover Our Mission</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="lg:col-span-6">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
              className="group flex h-full flex-col gap-3 rounded-2xl border border-white/15 bg-white/[0.045] p-3 shadow-[0_24px_60px_-15px_rgba(124,58,237,0.4)] backdrop-blur-md"
            >
              <MediaFrame
                src={WEBSITE_CONFIG.heroImage}
                alt={WEBSITE_CONFIG.heroImageAlt}
                fallbackTitle="Swarnim Inotecs Technology Studio"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
                className="rounded-xl border-white/10"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-1.5 pb-0.5 text-xs text-[#94A3B8]">
                <span className="font-semibold text-white">
                  Swarnim Inotecs Builder Studio
                </span>
                <span className="text-[#67E8F9]">Coding · Electronics · Robotics · AI Prototyping</span>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
