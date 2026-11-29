import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { CLASS_STAGES } from '../../data/learningJourney';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../lib/cn';

export function StudentJourneyPreview() {
  const [activeId, setActiveId] = useState(CLASS_STAGES[0]?.id ?? 'class-6');
  const activeStage = CLASS_STAGES.find((stage) => stage.id === activeId) ?? CLASS_STAGES[0];

  return (
    <section className="border-y border-[#E5E7EB] bg-[#EFF6FF]/55 py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Your Learning Journey"
            title="Start Small. Learn More. Build Bigger."
            description="Select your class below to preview how skills, technologies, and hands-on projects grow step by step from Class 6 through Class 12."
            action={
              <Button to="/learning-journey" variant="secondary" size="sm">
                <span>Explore Your Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        {/* Interactive Class 6–12 Selector Tabs */}
        <div
          role="tablist"
          aria-label="Class 6 to Class 12 learning stages"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
        >
          {CLASS_STAGES.map((stage) => {
            const isSelected = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveId(stage.id)}
                className={cn(
                  'flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]',
                  isSelected
                    ? 'border-[#2563EB] bg-[#0B1F4B] text-white shadow-[0_14px_30px_-20px_rgba(11,31,75,0.45)]'
                    : 'border-[#DCE8FF] bg-white text-[#0B1F4B] hover:border-[#2563EB]',
                )}
              >
                <span
                  className={cn(
                    'font-mono text-xs font-bold',
                    isSelected ? 'text-[#93C5FD]' : 'text-[#2563EB]',
                  )}
                >
                  {stage.classLabel}
                </span>
                <span className="mt-1 font-display text-xs font-bold leading-snug">
                  {stage.stageName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Class Stage Detail Panel */}
        {activeStage && (
          <div
            role="tabpanel"
            className="rounded-3xl border border-[#DCE8FF] bg-white p-6 shadow-[0_20px_48px_-34px_rgba(11,31,75,0.2)] sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <p className="font-mono text-xs font-bold text-[#2563EB]">
                  {activeStage.classLabel} · {activeStage.stageName}
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
                  {activeStage.theme}
                </h3>
                <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                  {activeStage.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Button to="/learning-journey" size="sm">
                    <span>Explore Your Journey</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Link
                    to={activeStage.recommendedTrackPath}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>{activeStage.recommendedTrackLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
                <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5 space-y-3">
                  <h4 className="font-display text-sm font-bold text-[#0B1F4B]">
                    Topics You Explore
                  </h4>
                  <ul className="space-y-2">
                    {activeStage.topics.slice(0, 6).map((topic) => (
                      <li key={topic} className="flex items-start gap-2 text-xs text-[#334155]">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-5">
                  <div className="space-y-3">
                    <h4 className="font-display text-sm font-bold text-[#0B1F4B]">
                      Example Projects
                    </h4>
                    <ul className="space-y-2">
                      {activeStage.projects.map((proj) => (
                        <li key={proj} className="flex items-start gap-2 text-xs text-[#334155]">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{proj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-[#DCE8FF] pt-3">
                    <p className="text-[11px] font-semibold text-[#64748B]">Key Skills Developed</p>
                    <p className="mt-1 text-xs font-semibold text-[#0B1F4B]">
                      {activeStage.skills.join(' · ')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
