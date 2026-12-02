import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Layers } from 'lucide-react';
import type { ClassStageData } from '../../data/learningJourney';
import { getProgramIcon } from '../../lib/icons';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';

interface ClassDetailPanelProps {
  stage: ClassStageData;
  stageIndex: number;
  totalStages: number;
  onPrevious: () => void;
  onNext: () => void;
}

export function ClassDetailPanel({
  stage,
  stageIndex,
  totalStages,
  onPrevious,
  onNext,
}: ClassDetailPanelProps) {
  const prefersReducedMotion = useReducedMotion();
  const Icon = getProgramIcon(stage.icon);

  return (
    <motion.div
      key={stage.id}
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-8 lg:p-10 shadow-[0_22px_50px_-30px_rgba(11,31,75,0.18)]"
    >
      {/* Top Header + Prev/Next Stepper */}
      <div className="flex flex-col justify-between gap-5 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white">
            <Icon className="h-6 w-6" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold text-[#2563EB]">
              {stage.classLabel} · Stage 0{stageIndex + 1} of 0{totalStages} · {stage.stageName}
            </p>
            <h3 className="type-h2 text-[#0B1F4B]">{stage.theme}</h3>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onPrevious}
            disabled={stageIndex === 0}
            aria-label="Previous class stage"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-xs font-semibold text-[#0B1F4B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev Class</span>
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={stageIndex === totalStages - 1}
            aria-label="Next class stage"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3.5 text-xs font-semibold text-[#0B1F4B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            <span>Next Class</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-7">
          <p className="type-body-lg">{stage.description}</p>

          {/* Topics Explored */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#0B1F4B]">
              Topics Students Explore
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {stage.topics.map((topic) => (
                <div
                  key={topic}
                  className="flex items-center gap-2.5 rounded-xl border border-[#F1F5F9] bg-[#F8FAFF] px-3.5 py-2.5 text-sm font-medium text-[#111827]"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Optional Guided Activities (Classes 6–7) */}
          {stage.activities && stage.activities.length > 0 && (
            <div>
              <h4 className="font-display text-sm font-bold text-[#0B1F4B]">
                Guided Activities
              </h4>
              <ul className="mt-3 space-y-2">
                {stage.activities.map((activity) => (
                  <li
                    key={activity}
                    className="flex items-start gap-2.5 text-sm text-[#475569]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Visual + Projects + Skills */}
        <div className="lg:col-span-5 space-y-5">
          {stage.featuredImage ? (
            <div className="space-y-2">
              <MediaFrame
                src={stage.featuredImage}
                alt={stage.featuredImageAlt ?? stage.theme}
                fallbackTitle={stage.stageName}
                aspectClassName="aspect-[16/10]"
              />
              <p className="text-xs font-medium text-[#64748B]">{stage.visualCaption}</p>
            </div>
          ) : (
            <div className="rounded-2xl border border-[#DCE8FF] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F8FAFF] p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1F4B] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-[#0B1F4B]">
                    {stage.classLabel} Focus
                  </p>
                  <p className="text-xs text-[#64748B]">{stage.visualCaption}</p>
                </div>
              </div>
            </div>
          )}

          {/* Possible Projects */}
          <div className="rounded-2xl border border-[#DCE8FF] bg-[#F8FAFF] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <h4 className="font-display text-sm font-bold text-[#0B1F4B]">
                  Example Student Projects
                </h4>
              </div>
              <Link
                to="/projects"
                className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
              >
                All Projects
              </Link>
            </div>
            <ul className="space-y-2 text-sm text-[#334155]">
              {stage.projects.map((project) => {
                const lower = project.toLowerCase();
                const projectHref = lower.includes('rain')
                  ? '/projects/rain-detection'
                  : lower.includes('fire')
                    ? '/projects/fire-detection'
                    : lower.includes('irrigation')
                      ? '/projects/smart-irrigation'
                      : lower.includes('obstacle')
                        ? '/projects/obstacle-avoiding-robot'
                        : lower.includes('robot')
                          ? '/projects/robot-car'
                          : lower.includes('smart home')
                            ? '/projects/smart-home'
                            : lower.includes('python') || lower.includes('calculator')
                              ? '/projects/python-projects'
                              : lower.includes('web') || lower.includes('portfolio')
                                ? '/projects/web-projects'
                                : null;

                return (
                  <li key={project} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]"
                      aria-hidden="true"
                    />
                    {projectHref ? (
                      <Link
                        to={projectHref}
                        className="font-medium text-[#0B1F4B] underline-offset-4 hover:text-[#2563EB] hover:underline"
                      >
                        {project}
                      </Link>
                    ) : (
                      <span>{project}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Skills Developed (Clean unboxed metadata style) */}
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 space-y-2.5">
            <h4 className="font-display text-sm font-bold text-[#0B1F4B]">
              Core Skills Developed
            </h4>
            <p className="text-sm font-medium leading-relaxed text-[#2563EB]">
              {stage.skills.join(' · ')}
            </p>
          </div>
        </div>
      </div>

      {/* Stage Footer CTA Bar */}
      <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center">
        <Link
          to={stage.recommendedTrackPath}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
        >
          <span>{stage.recommendedTrackLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        <Button to="/enroll" size="sm">
          <span>Book a Free Demo for {stage.classLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </motion.div>
  );
}
