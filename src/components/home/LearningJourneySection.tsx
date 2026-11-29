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
        <Reveal>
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
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[28px] hidden h-[2px] bg-[#E5E7EB] lg:block"
          >
            <div
              className="h-full bg-[#2563EB] transition-all duration-300 ease-out"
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
                      'group relative flex h-full w-full flex-col text-left rounded-2xl border p-6 transition-all duration-200 cursor-pointer',
                      isSelected
                        ? 'border-[#2563EB] bg-[#F3F7FF]/75 shadow-[0_16px_34px_-22px_rgba(37,99,235,0.35)] -translate-y-0.5'
                        : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/45 hover:-translate-y-0.5',
                    )}
                  >
                    {/* Node Header with Icon & Editorial Stage Index */}
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={cn(
                          'relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border transition-colors duration-200',
                          isReached
                            ? 'border-[#2563EB] bg-[#2563EB] text-white'
                            : 'border-[#DCE8FF] bg-[#F3F7FF] text-[#2563EB]',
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
                      <p className="text-xs font-bold tracking-wide text-[#2563EB]">
                        {stage.grades}
                      </p>
                      <h3 className="type-h3 text-[#0B1F4B]">{stage.role}</h3>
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
