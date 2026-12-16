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
    <section ref={sectionRef} className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#2563EB]/6 blur-3xl"
      />
      <Container className="relative">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="left" className="flex flex-col justify-center lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 type-label text-[#2563EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" aria-hidden="true" />
              About Swarnim Inotecs
            </p>
            <h2 className="type-h2 text-[#0F172A]">
              Technology Is Changing the World.{' '}
              <span className="text-gradient-primary">Students Should Learn to Build It.</span>
            </h2>
            <p className="type-body-lg">
              Technology is becoming part of every industry. We believe students should not only
              use technology but also understand it, experiment with it and create solutions of
              their own.
            </p>
            <p className="type-body">
              Swarnim Inotecs is a modern technology education startup guiding learners in Classes
              6–12 through structured software engineering, hardware prototyping, robotics, and
              artificial intelligence in an active builder-first environment.
            </p>

            <div className="pt-2">
              <Button to="/about" variant="secondary" size="md">
                <span>Discover Our Mission</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="lg:col-span-6">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
              className="group flex h-full flex-col gap-3"
            >
              <MediaFrame
                src={WEBSITE_CONFIG.heroImage}
                alt={WEBSITE_CONFIG.heroImageAlt}
                fallbackTitle="Swarnim Inotecs Technology Studio"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
                className="rounded-2xl border-[#2563EB]/20 shadow-[0_18px_40px_-20px_rgba(37,99,235,0.25)]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#64748B]">
                <span className="font-semibold text-[#0F172A]">
                  Swarnim Inotecs Builder Studio
                </span>
                <span>Coding · Electronics · Robotics · AI Prototyping</span>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
