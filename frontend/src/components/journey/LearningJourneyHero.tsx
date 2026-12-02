import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Monitor,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { cn } from '../../lib/cn';

interface LearningJourneyHeroProps {
  onExploreClick: () => void;
}

const HERO_PATH_STEPS = [
  { id: 'computer', label: 'Computer', sub: 'Class 6', icon: Monitor },
  { id: 'code', label: 'Code', sub: 'Class 7–8', icon: Code2 },
  { id: 'electronics', label: 'Electronics', sub: 'Class 9', icon: Cpu },
  { id: 'robot', label: 'Robot', sub: 'Class 10', icon: Bot },
  { id: 'ai', label: 'AI', sub: 'Class 11', icon: Sparkles },
  { id: 'innovation', label: 'Innovation', sub: 'Class 12', icon: Rocket },
];

export function LearningJourneyHero({ onExploreClick }: LearningJourneyHeroProps) {
  const [highlightedStep, setHighlightedStep] = useState(5);
  const prefersReducedMotion = useReducedMotion();

  const reveal = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFF] to-white pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-22">
      {/* Subtle dotted grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(37, 99, 235, 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 72% 30%, black 25%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 72% 30%, black 25%, transparent 100%)',
        }}
      />

      <Container className="relative z-10">
        <Breadcrumbs
          items={[
            { label: 'Home', path: '/' },
            { label: 'Explore', path: '/programs' },
            { label: 'Learning Journey' },
          ]}
        />

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <motion.p
              {...reveal(0)}
              className="type-label text-[#2563EB]"
            >
              Classes 6–12 · Multi-Year Technology Roadmap
            </motion.p>

            <motion.h1 {...reveal(0.06)} className="type-display text-[#0B1F4B]">
              From Curious Student.{' '}
              <span className="block sm:inline">
                To{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#1D4ED8] bg-clip-text text-transparent">
                    Future Technologist.
                  </span>
                  <svg
                    viewBox="0 0 280 12"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1.5 left-0 w-full"
                  >
                    <motion.path
                      d="M3 8.5C75 2.5 190 2 277 7.2"
                      stroke="#2563EB"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>
                </span>
              </span>
            </motion.h1>

            <motion.p {...reveal(0.12)} className="type-body-lg max-w-xl">
              Every student starts with curiosity. Through a structured journey of exploring,
              coding, building and experimenting, students gradually develop the skills and
              confidence to create technology of their own.
            </motion.p>

            <motion.div
              {...reveal(0.18)}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Button size="lg" onClick={onExploreClick}>
                <span>Explore Your Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/enroll" variant="secondary" size="lg">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>
          </div>

          {/* Right Column: Animated Visual Growth Pathway */}
          <motion.div {...reveal(0.14)} className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-7 shadow-[0_24px_56px_-28px_rgba(11,31,75,0.16)]">
              <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-4">
                <div>
                  <p className="font-display text-sm font-bold text-[#0B1F4B]">
                    Multi-Year Skill Growth Path
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Computer → Code → Electronics → Robot → AI → Innovation
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#2563EB] whitespace-nowrap">
                  6 → 12
                </span>
              </div>

              {/* Connected SVG Pathway */}
              <div className="relative mt-6">
                <svg
                  viewBox="0 0 420 120"
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute inset-x-4 top-6 h-24 w-[calc(100%-2rem)]"
                >
                  <path
                    d="M 24 22 C 110 22, 130 96, 210 96 C 290 96, 310 22, 396 22"
                    fill="none"
                    stroke="#DBEAFE"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d="M 24 22 C 110 22, 130 96, 210 96 C 290 96, 310 22, 396 22"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    animate={{ pathLength: (highlightedStep + 1) / HERO_PATH_STEPS.length }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {HERO_PATH_STEPS.map((step, index) => {
                    const Icon = step.icon;
                    const isReached = index <= highlightedStep;
                    const isCurrent = index === highlightedStep;

                    return (
                      <motion.button
                        key={step.id}
                        type="button"
                        onClick={() => setHighlightedStep(index)}
                        onMouseEnter={() => setHighlightedStep(index)}
                        animate={
                          prefersReducedMotion
                            ? undefined
                            : { y: index % 2 === 0 ? [-2, 2, -2] : [2, -2, 2] }
                        }
                        transition={{
                          duration: 4.5 + index * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className={cn(
                          'flex items-center gap-3 rounded-2xl border p-3.5 text-left transition-all duration-150 cursor-pointer',
                          isCurrent
                            ? 'border-[#2563EB] bg-[#EFF6FF] shadow-[0_12px_26px_-16px_rgba(37,99,235,0.45)]'
                            : isReached
                              ? 'border-[#BFDBFE] bg-white hover:border-[#2563EB]'
                              : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/45',
                        )}
                      >
                        <span
                          className={cn(
                            'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                            isReached
                              ? 'bg-[#2563EB] text-white'
                              : 'bg-[#EFF6FF] text-[#2563EB]',
                          )}
                          aria-hidden="true"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-display text-xs font-bold text-[#0B1F4B]">
                            {step.label}
                          </span>
                          <span className="block font-mono text-[10px] text-[#64748B]">
                            {step.sub}
                          </span>
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-[#0B1F4B] px-4 py-3 text-white">
                <p className="text-xs text-slate-200">
                  Stage {highlightedStep + 1} of 6:{' '}
                  <span className="font-semibold text-white">
                    {HERO_PATH_STEPS[highlightedStep].label}
                  </span>{' '}
                  <span className="text-[#93C5FD]">
                    ({HERO_PATH_STEPS[highlightedStep].sub})
                  </span>
                </p>
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="text-xs font-semibold text-[#60A5FA] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  Inspect roadmap ↓
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
