import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { LEARNING_JOURNEY_STAGES } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';
import { cn } from '../../lib/cn';

export function LearningJourneySection() {
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const progressPercent = (selectedStageIndex / (LEARNING_JOURNEY_STAGES.length - 1)) * 100;

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Class 6–12 Roadmap"
            title="From Curious Student to Future Innovator."
            description="Technology learning should evolve with every student's curiosity, skills and age."
            action={
              <Button to="/learning-journey" variant="secondary" size="sm">
                <span>Explore the Complete Learning Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        {/* Desktop Interactive Connected Progress Track */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[28px] hidden h-[2px] bg-[#E2E8F0] lg:block"
          >
            <div
              className="h-full bg-gradient-to-r from-[#2563EB] via-[#7C3AED] to-[#06B6D4] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {LEARNING_JOURNEY_STAGES.map((stage, index) => {
              const Icon = getProgramIcon(stage.icon);
              const isSelected = index === selectedStageIndex;
              const isReached = index <= selectedStageIndex;

              return (
                <StaggerItem key={stage.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedStageIndex(index)}
                    onMouseEnter={() => setSelectedStageIndex(index)}
                    aria-pressed={isSelected}
                    className={cn(
                      'group relative flex h-full w-full flex-col text-left rounded-2xl border p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer',
                      isSelected
                        ? 'border-[#7C3AED]/55 bg-gradient-to-b from-[#F5F9FF] to-[#F8F5FF] shadow-[0_18px_36px_-20px_rgba(124,58,237,0.32)] -translate-y-1.5'
                        : 'border-[#E2E8F0] bg-white hover:border-[#2563EB]/45 hover:-translate-y-1',
                    )}
                  >
                    {/* Node Header with Icon & Editorial Stage Index */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-250',
                          isReached
                            ? 'border-transparent bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-sm'
                            : 'border-[#2563EB]/20 bg-[#F5F9FF] text-[#2563EB]',
                        )}
                        aria-hidden="true"
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      <span className="font-mono text-xs font-semibold tabular-nums text-[#64748B]">
                        Stage {stage.stageNumber}
                      </span>
                    </div>

                    {/* Grade Level & Role Title */}
                    <div className="mt-5 space-y-1">
                      <p className="text-xs font-bold tracking-wide text-[#7C3AED]">
                        {stage.grades}
                      </p>
                      <h3 className="type-h3 text-[#0F172A]">{stage.role}</h3>
                    </div>

                    {/* Concise Stage Focus List */}
                    <ul className="mt-4 space-y-2 border-t border-[#E5E7EB]/80 pt-4 text-sm text-[#475569]">
                      {stage.topics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        <Reveal className="mt-10 flex justify-center">
          <Button to="/learning-journey" variant="secondary" size="md">
            <span>Explore the Complete Learning Journey</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
