import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';

export function StudentHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#EFF6FF] via-[#F8FBFF] to-white pb-16 pt-8 sm:pb-20 lg:pb-24 lg:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#BFDBFE 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative space-y-8">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Students' }]} />

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Energetic Typographic Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-6 lg:col-span-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Swarnim Inotecs · For Students in Classes 6–12
              </p>
              <h1
                className="font-display text-4xl font-bold tracking-tight text-[#0B1F4B] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Your Curiosity Can Build the Future.
              </h1>
              <p className="font-display text-lg font-semibold text-[#2563EB] sm:text-xl">
                Learn Technology. Build Projects. Create Something Amazing.
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Explore coding, robotics, electronics, AI and exciting technology projects. Start with
              curiosity and turn your ideas into something real.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button to="/programs" size="lg">
                <span>Explore What You Can Learn</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/learning-journey" variant="secondary" size="lg">
                <span>Start Your Learning Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#DCE8FF] pt-5 text-xs font-medium text-[#64748B]">
              <span>Coding</span>
              <span aria-hidden="true">·</span>
              <span>Robotics</span>
              <span aria-hidden="true">·</span>
              <span>Electronics &amp; IoT</span>
              <span aria-hidden="true">·</span>
              <span>Artificial Intelligence</span>
              <span aria-hidden="true">·</span>
              <span>Hands-On Projects</span>
            </div>
          </motion.div>

          {/* Right Framed Student Studio Visual */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-[#DCE8FF] bg-white p-3 shadow-[0_24px_55px_-32px_rgba(11,31,75,0.28)] sm:p-4">
              <MediaFrame
                src="/src/assets/images/student_hero_creator_1795891638535.jpg"
                alt="Students collaborating on a wheeled robotics rover, microcontroller circuit breadboard, and Python coding laptop in a bright technology studio"
                fallbackTitle="Swarnim Inotecs Student Innovation Studio"
                aspectClassName="aspect-[4/3]"
                priority
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs">
                <span className="font-semibold text-[#0B1F4B]">
                  Don&apos;t Just Learn Technology. Build It.
                </span>
                <span className="text-[#64748B]">Classes 6–12 · Real Projects</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
