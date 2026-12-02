import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import type { ProgramDetailData } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';
import { cn } from '../../lib/cn';

const MODULE_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.orange,
  DOMAIN_ACCENTS.pink,
];

interface LearningModulesProps {
  program: ProgramDetailData;
}

export function LearningModules({ program }: LearningModulesProps) {
  const [openIndices, setOpenIndices] = useState<number[]>([0, 1]);
  const prefersReducedMotion = useReducedMotion();

  const allExpanded = openIndices.length === program.modules.length;

  const toggleIndex = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index],
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(program.modules.map((_, idx) => idx));
    }
  };

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        {/* Optional 7-Step Creation Process (for Innovation & Projects) */}
        {program.processSteps && program.processSteps.length > 0 && (
          <Reveal>
            <div className="space-y-8 pb-6 border-b border-[#E5E7EB]">
              <SectionHeading
                eyebrow="How Ideas Become Builds"
                title="Our 7-Step Innovation Process"
                description="Students follow a clear, repeatable engineering cycle from observing a real problem to presenting a working solution."
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {program.processSteps.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFF] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-white"
                  >
                    <p className="font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                      Step {step.step}
                    </p>
                    <h3 className="mt-2 font-display text-base font-bold text-[#0B1F4B]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* Interactive Curriculum Modules Accordion */}
        <Reveal>
          <SectionHeading
            eyebrow="Curriculum Preview"
            title={program.modulesHeading ?? 'Structured Learning Modules'}
            description={
              program.modulesDescription ??
              'Expand any module below to explore how concepts build progressively from fundamentals to practical builds.'
            }
            action={
              <button
                type="button"
                onClick={toggleAll}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-[#E5E7EB] bg-white px-4 py-2 text-xs font-semibold text-[#0B1F4B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] cursor-pointer whitespace-nowrap"
              >
                {allExpanded ? 'Collapse All Modules' : 'Expand All Modules'}
              </button>
            }
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
          {program.modules.map((mod, index) => {
            const isOpen = openIndices.includes(index);
            const style = MODULE_ACCENTS[index % MODULE_ACCENTS.length];
            return (
              <div
                key={mod.number}
                className={cn(
                  'relative overflow-hidden rounded-2xl border transition-all duration-250',
                  isOpen
                    ? cn(style.cardBg, style.border, 'shadow-[0_14px_30px_-18px_rgba(37,99,235,0.22)]')
                    : 'border-[#E2E8F0] bg-white hover:border-[#2563EB]/35',
                )}
              >
                {isOpen && (
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                )}
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={cn(
                        'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold tabular-nums transition-all duration-200',
                        style.iconBg,
                        style.iconText,
                      )}
                    >
                      {mod.number}
                    </span>
                    <span className="font-display text-[0.98rem] font-bold text-[#0F172A]">
                      Module {Number(mod.number)}: {mod.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 shrink-0 text-[#64748B] transition-transform duration-200',
                      isOpen && 'rotate-180 text-[#2563EB]',
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E5E7EB]/80 px-5 pb-5 pt-4 space-y-3.5">
                        <p className="text-sm leading-relaxed text-[#475569]">{mod.summary}</p>
                        <ul className="space-y-1.5">
                          {mod.keyTopics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-xs font-medium text-[#0B1F4B]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                                aria-hidden="true"
                              />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Mid-Page Conversion CTA Strip (After Curriculum) */}
        <Reveal>
          <div className="relative overflow-hidden flex flex-col justify-between gap-5 rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-r from-[#F5F9FF] via-[#F8F5FF] to-[#F0FDFF] p-6 sm:p-7 lg:flex-row lg:items-center shadow-[0_14px_32px_-20px_rgba(37,99,235,0.22)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4]" aria-hidden="true" />
            <div className="max-w-xl space-y-1.5">
              <p className="type-label text-[#7C3AED]">Guided Walkthrough</p>
              <h3 className="type-h3 text-[#0F172A]">
                Want to see how {program.name} fits your student&apos;s class level?
              </h3>
              <p className="text-sm text-[#64748B]">
                Preview live mentor sessions and discuss an appropriate starting pace in a free demo.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/enroll" size="md">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/programs" variant="secondary" size="md">
                Explore Other Programs
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
