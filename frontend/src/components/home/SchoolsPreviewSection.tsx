import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { SCHOOL_PARTNERSHIP_POINTS } from '../../data/homepage';
import { WEBSITE_CONFIG } from '../../data/website';

export function SchoolsPreviewSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1.02, 0.98]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gradient-to-br from-[#F0FDF4] via-[#F0FDFF] to-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="left" className="group lg:col-span-6">
            <motion.div
              style={prefersReducedMotion ? undefined : { scale: imageScale }}
              className="h-full"
            >
              <MediaFrame
                src={WEBSITE_CONFIG.schoolsImage}
                alt={WEBSITE_CONFIG.schoolsImageAlt}
                fallbackTitle="Swarnim Inotecs Partner School STEM Studio"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                className="rounded-2xl border-[#10B981]/25 shadow-[0_18px_40px_-20px_rgba(16,185,129,0.22)]"
              />
            </motion.div>
          </Reveal>

          <Reveal direction="right" delay={0.1} className="flex flex-col justify-center lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 type-label text-[#059669]">
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#10B981] to-[#06B6D4]" aria-hidden="true" />
              For Schools &amp; Institutions
            </p>
            <h2 className="type-h2 text-[#0F172A]">
              Bring Coding, Robotics, and STEM Innovation Labs to Your Campus.
            </h2>
            <p className="type-body-lg">
              We partner with forward-looking schools to deliver structured, practical technology
              education for Classes 6–12—combining curriculum design, studio kits, and mentor-led
              workshops.
            </p>

            <ul className="space-y-3 pt-1">
              {SCHOOL_PARTNERSHIP_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#1E293B] sm:text-[0.95rem]">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Button to="/schools" size="md">
                <span>Explore School Partnerships</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
              <Button to="/workshops" variant="secondary" size="md">
                School Workshops
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
