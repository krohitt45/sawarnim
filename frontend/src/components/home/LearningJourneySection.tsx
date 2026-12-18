import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { PREMIUM_EASE } from '../../lib/motionVariants';
import { LEARNING_JOURNEY_STAGES } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';
import { cn } from '../../lib/cn';

interface StageTheme {
  accentHex: string;
  badgeText: string;
  activeBorder: string;
  activeBg: string;
  activeShadow: string;
  iconBox: string;
  checkIcon: string;
  progressBar: string;
}

const STAGE_THEMES: StageTheme[] = [
  {
    accentHex: '#60A5FA',
    badgeText: 'text-[#60A5FA]',
    activeBorder: 'border-blue-400/60',
    activeBg: 'bg-blue-500/15',
    activeShadow: 'shadow-[0_14px_34px_-12px_rgba(37,99,235,0.55)]',
    iconBox: 'bg-blue-500/20 border-blue-400/45 text-[#60A5FA]',
    checkIcon: 'text-[#60A5FA]',
    progressBar: 'from-[#3B82F6] to-[#22D3EE]',
  },
  {
    accentHex: '#22D3EE',
    badgeText: 'text-[#22D3EE]',
    activeBorder: 'border-cyan-400/60',
    activeBg: 'bg-cyan-500/15',
    activeShadow: 'shadow-[0_14px_34px_-12px_rgba(6,182,212,0.55)]',
    iconBox: 'bg-cyan-500/20 border-cyan-400/45 text-[#22D3EE]',
    checkIcon: 'text-[#22D3EE]',
    progressBar: 'from-[#06B6D4] to-[#60A5FA]',
  },
  {
    accentHex: '#C084FC',
    badgeText: 'text-[#C084FC]',
    activeBorder: 'border-purple-400/60',
    activeBg: 'bg-purple-500/15',
    activeShadow: 'shadow-[0_14px_34px_-12px_rgba(168,85,247,0.55)]',
    iconBox: 'bg-purple-500/20 border-purple-400/45 text-[#C084FC]',
    checkIcon: 'text-[#C084FC]',
    progressBar: 'from-[#7C3AED] to-[#EC4899]',
  },
  {
    accentHex: '#34D399',
    badgeText: 'text-[#34D399]',
    activeBorder: 'border-emerald-400/60',
    activeBg: 'bg-emerald-500/15',
    activeShadow: 'shadow-[0_14px_34px_-12px_rgba(16,185,129,0.55)]',
    iconBox: 'bg-emerald-500/20 border-emerald-400/45 text-[#34D399]',
    checkIcon: 'text-[#34D399]',
    progressBar: 'from-[#10B981] to-[#22D3EE]',
  },
];

export function LearningJourneySection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedStageIndex, setSelectedStageIndex] = useState(2); // Highlight Stage 03 initially or interactive
  const activeStage = LEARNING_JOURNEY_STAGES[selectedStageIndex];
  const activeTheme = STAGE_THEMES[selectedStageIndex % STAGE_THEMES.length];
  const ActiveIcon = getProgramIcon(activeStage.icon);
  const progressPercent = ((selectedStageIndex + 1) / LEARNING_JOURNEY_STAGES.length) * 100;

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 pt-10 pb-14 text-white sm:pt-12 sm:pb-16 lg:pt-12 lg:pb-20"
      style={{
        background:
          'radial-gradient(circle at 80% 25%, rgba(124,58,237,0.2), transparent 45%), radial-gradient(circle at 15% 75%, rgba(6,182,212,0.14), transparent 45%), linear-gradient(180deg, #0E092D 0%, #090624 100%)',
      }}
    >
      {/* Subtle Futuristic Grid */}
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
        <Reveal direction="left">
          <SectionHeading
            tone="dark"
            eyebrow="Class 6–12 Roadmap"
            title="From Curious Student to Future Innovator."
            description="Technology learning should evolve with every student's curiosity, skills and age."
            action={
              <Button
                to="/learning-journey"
                variant="dark-secondary"
                size="sm"
                className="rounded-full border-white/20 bg-white/[0.06] text-white backdrop-blur-md hover:border-[#38BDF8]/60 hover:bg-white/10"
              >
                <span>Explore the Complete Learning Journey</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Button>
            }
          />
        </Reveal>

        {/* Option 2: Interactive Stage Switcher (Left Tabs + Right Glass Detail Showcase) */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:mt-9 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: 4 Stacked Stage Selector Tabs */}
          <Reveal direction="left" className="flex flex-col justify-between gap-3 lg:col-span-4">
            {LEARNING_JOURNEY_STAGES.map((stage, index) => {
              const Icon = getProgramIcon(stage.icon);
              const theme = STAGE_THEMES[index % STAGE_THEMES.length];
              const isSelected = index === selectedStageIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageIndex(index)}
                  onMouseEnter={() => setSelectedStageIndex(index)}
                  aria-pressed={isSelected}
                  className={cn(
                    'group flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                    isSelected
                      ? `${theme.activeBorder} ${theme.activeBg} ${theme.activeShadow} translate-x-1`
                      : 'border-white/10 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]',
                  )}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={cn(
                        'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105',
                        isSelected
                          ? theme.iconBox
                          : 'border-white/15 bg-white/[0.05] text-[#94A3B8]',
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className={cn('text-[11px] font-bold uppercase tracking-wider', isSelected ? theme.badgeText : 'text-[#94A3B8]')}>
                        Stage {stage.stageNumber} · {stage.grades}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-white">
                        {stage.role}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight
                    className={cn(
                      'h-4 w-4 shrink-0 transition-transform duration-300',
                      isSelected ? `${theme.badgeText} translate-x-1` : 'text-[#64748B]',
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </Reveal>

          {/* Right Column: Active Stage Dark Glass Showcase Card */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-8">
            <div
              className={cn(
                'relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-white/[0.045] p-6 backdrop-blur-xl transition-colors duration-300 sm:p-8',
                activeTheme.activeBorder,
                activeTheme.activeShadow,
              )}
            >
              {/* Top Glowing Progress Track */}
              <div className="absolute inset-x-0 top-0 h-1 bg-white/10">
                <motion.div
                  className={`h-full bg-gradient-to-r ${activeTheme.progressBar}`}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.45, ease: PREMIUM_EASE }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                  className="space-y-6 pt-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={cn(
                          'flex h-14 w-14 items-center justify-center rounded-2xl border shadow-inner',
                          activeTheme.iconBox,
                        )}
                      >
                        <ActiveIcon className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <div>
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-3 py-0.5 text-xs font-bold tracking-wide',
                            activeTheme.badgeText,
                          )}
                        >
                          Stage {activeStage.stageNumber} · {activeStage.grades}
                        </span>
                        <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                          {activeStage.role}
                        </h3>
                      </div>
                    </div>

                    <span className="font-mono text-xs font-semibold text-[#94A3B8]">
                      {selectedStageIndex + 1} / {LEARNING_JOURNEY_STAGES.length}
                    </span>
                  </div>

                  {/* Topics Checklist Grid */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeStage.topics.map((topic, idx) => (
                      <motion.div
                        key={topic}
                        initial={prefersReducedMotion ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.06, ease: PREMIUM_EASE }}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-[#E2E8F0]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/[0.08]">
                          <Check className={cn('h-3.5 w-3.5', activeTheme.checkIcon)} aria-hidden="true" />
                        </span>
                        <span className="font-medium">{topic}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-[#94A3B8]">
                  Structured progression tailored for {activeStage.grades}.
                </p>
                <Button
                  to="/learning-journey"
                  variant="dark-primary"
                  size="sm"
                  className="rounded-full"
                >
                  <span>Explore Complete Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
