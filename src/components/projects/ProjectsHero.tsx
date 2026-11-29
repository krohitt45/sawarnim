import { ArrowDown, ArrowRight, Cpu, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { FloatingElement } from '../animations/FloatingElement';

interface ProjectsHeroProps {
  onExploreClick: () => void;
}

export function ProjectsHero({ onExploreClick }: ProjectsHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#EFF6FF] via-[#F8FBFF] to-white pb-16 pt-8 sm:pb-20 lg:pb-24 lg:pt-12">
      {/* Subtle Blueprint Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#BFDBFE 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative space-y-8">
        <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Projects' }]} />

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hero Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-6 lg:col-span-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Swarnim Inotecs · Innovation Gallery · Classes 6–12
              </p>

              <h1
                className="font-display text-4xl font-bold tracking-tight text-[#0B1F4B] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Ideas Are Meant to Be Built.
              </h1>

              <p className="font-display text-xl font-semibold text-[#2563EB] sm:text-2xl">
                From Your First Code. To Your First Robot.
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              Explore exciting technology projects that bring coding, electronics, robotics, IoT and
              creative problem-solving to life. Every project begins with curiosity and grows
              through experimentation.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore Projects</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>

              <Button to="/enroll" variant="secondary" size="lg">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {/* Quiet Unboxed Domain Summary */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#DCE8FF] pt-5 text-xs font-medium text-[#64748B]">
              <span>8 Hands-On Builds</span>
              <span aria-hidden="true">·</span>
              <span>Robotics</span>
              <span aria-hidden="true">·</span>
              <span>Electronics &amp; IoT</span>
              <span aria-hidden="true">·</span>
              <span>Python &amp; Web</span>
              <span aria-hidden="true">·</span>
              <span>Automation</span>
            </div>
          </motion.div>

          {/* Right Editorial Project Collage */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-center lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              {/* Primary Collage Focal Image: Robot Car */}
              <div className="col-span-7 space-y-3.5 sm:space-y-4">
                <div className="overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white p-2 shadow-[0_20px_45px_-28px_rgba(11,31,75,0.28)]">
                  <MediaFrame
                    src="/src/assets/images/project_robot_car_1795888296046.jpg"
                    alt="Four-wheel student Robot Car prototype on an engineering workbench"
                    fallbackTitle="Robot Car Prototype"
                    aspectClassName="aspect-[4/3]"
                    priority
                  />
                  <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-xs">
                    <span className="font-semibold text-[#0B1F4B]">Robot Car</span>
                    <span className="text-[#64748B]">Motors · Robotics</span>
                  </div>
                </div>

                {/* Secondary Collage Card: Python Coding */}
                <div className="overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white p-2 shadow-[0_18px_40px_-28px_rgba(11,31,75,0.2)]">
                  <MediaFrame
                    src="/src/assets/images/project_python_coding_1795888297994.jpg"
                    alt="Laptop running interactive Python code beside logic flowchart notebook"
                    fallbackTitle="Python Coding"
                    aspectClassName="aspect-[16/10]"
                    priority
                  />
                  <div className="flex items-center justify-between px-2 pt-2 pb-1 text-xs">
                    <span className="font-semibold text-[#0B1F4B]">Python Logic</span>
                    <span className="text-[#64748B]">Coding · Games</span>
                  </div>
                </div>
              </div>

              {/* Offset Right Stack: Rain Sensor + Smart Home + Floating Hardware Note */}
              <div className="col-span-5 flex flex-col justify-between gap-3.5 pt-4 sm:gap-4 sm:pt-7">
                <div className="overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white p-2 shadow-[0_18px_40px_-28px_rgba(11,31,75,0.22)]">
                  <MediaFrame
                    src="/src/assets/images/project_rain_detection_1795881426708.jpg"
                    alt="Rain Detection System circuit with water droplet sensor and controller"
                    fallbackTitle="Rain Sensor Circuit"
                    aspectClassName="aspect-[4/3]"
                    priority
                  />
                  <div className="px-2 pt-2 pb-1 text-xs">
                    <p className="font-semibold text-[#0B1F4B]">Rain Sensor</p>
                    <p className="text-[#64748B]">Electronics · IoT</p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white p-2 shadow-[0_18px_40px_-28px_rgba(11,31,75,0.22)]">
                  <MediaFrame
                    src="/src/assets/images/project_smart_home_1795888296670.jpg"
                    alt="Miniature Smart Home prototype with automated room lighting and sensors"
                    fallbackTitle="Smart Home Model"
                    aspectClassName="aspect-[4/3]"
                    priority
                  />
                  <div className="px-2 pt-2 pb-1 text-xs">
                    <p className="font-semibold text-[#0B1F4B]">Smart Home</p>
                    <p className="text-[#64748B]">Automation · IoT</p>
                  </div>
                </div>

                <FloatingElement amplitude={5} duration={5.5}>
                  <div className="rounded-xl border border-[#BFDBFE] bg-[#0B1F4B] px-3.5 py-3 text-white shadow-lg">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#93C5FD]">
                      <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Build-First Studio</span>
                    </div>
                    <p className="mt-1 text-xs leading-snug text-white/85">
                      Sensors, code &amp; real prototypes designed for Classes 6–12.
                    </p>
                  </div>
                </FloatingElement>
              </div>
            </div>

            {/* Subtle Secondary Floating Tag on Desktop */}
            <FloatingElement
              amplitude={4}
              duration={6}
              className="pointer-events-none absolute -left-3 bottom-6 hidden xl:block"
            >
              <div className="flex items-center gap-2.5 rounded-xl border border-[#DCE8FF] bg-white/95 px-3.5 py-2.5 shadow-md backdrop-blur-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="text-xs">
                  <p className="font-semibold text-[#0B1F4B]">Idea → Prototype</p>
                  <p className="text-[#64748B]">Hands-on engineering</p>
                </div>
              </div>
            </FloatingElement>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
