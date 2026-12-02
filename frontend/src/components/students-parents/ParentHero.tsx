import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';

export function ParentHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#F8FBFF] via-white to-white pb-16 pt-8 sm:pb-20 lg:pb-24 lg:pt-12">
      <Container className="relative space-y-8">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Parents' }]} />

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Calm, Adult-Focused Typographic Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-6 lg:col-span-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Swarnim Inotecs · Information for Parents &amp; Guardians
              </p>
              <h1
                className="font-display text-4xl font-bold tracking-tight text-[#0B1F4B] sm:text-5xl lg:text-[3.15rem] lg:leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Help Your Child Learn to Understand and Create Technology.
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Technology is shaping the future. Give your child opportunities to explore how it
              works through coding, robotics, electronics, AI and practical projects.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button to="/programs" size="lg">
                <span>Explore Learning Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/book-demo" variant="secondary" size="lg">
                <span>Request a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#E5E7EB] pt-5 text-xs font-medium text-[#64748B]">
              <span>Classes 6–12</span>
              <span aria-hidden="true">·</span>
              <span>Beginner Friendly</span>
              <span aria-hidden="true">·</span>
              <span>Concept-First &amp; Practical</span>
              <span aria-hidden="true">·</span>
              <span>Online &amp; Offline Exploration</span>
            </div>
          </motion.div>

          {/* Right Reassuring Parent + Student Visual */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.52, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-[#DCE8FF] bg-white p-3 shadow-[0_22px_50px_-34px_rgba(11,31,75,0.22)] sm:p-4">
              <MediaFrame
                src="/src/assets/images/parent_hero_guidance_1795891639228.jpg"
                alt="Parent and middle-school student calmly exploring a laptop coding activity and safe low-voltage microcontroller sensor circuit together"
                fallbackTitle="Guided Technology Learning for Families"
                aspectClassName="aspect-[4/3]"
                priority
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs">
                <span className="font-semibold text-[#0B1F4B]">
                  Thoughtful, Practical Technology Education
                </span>
                <span className="text-[#64748B]">Built Around Curiosity &amp; Clarity</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
