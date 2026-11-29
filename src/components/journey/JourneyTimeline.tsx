import { useState, type RefObject } from 'react';
import { AnimatePresence } from 'motion/react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { CLASS_STAGES } from '../../data/learningJourney';
import { ClassStageCard } from './ClassStageCard';
import { ClassDetailPanel } from './ClassDetailPanel';

interface JourneyTimelineProps {
  sectionRef?: RefObject<HTMLElement | null>;
}

export function JourneyTimeline({ sectionRef }: JourneyTimelineProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selectedStage = CLASS_STAGES[selectedIndex];
  const progressPercent = (selectedIndex / (CLASS_STAGES.length - 1)) * 100;

  const handlePrevious = () => {
    setSelectedIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => Math.min(CLASS_STAGES.length - 1, prev + 1));
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Interactive Class 6 to Class 12 learning roadmap"
      className="border-y border-[#E5E7EB] bg-[#EFF6FF]/65 py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive Class 6–12 Roadmap"
            title="Select Any Class to Explore Its Stage."
            description="Click or tap any grade below to inspect the learning focus, topics, activities, example projects, and skills built during that year."
          />
        </Reveal>

        {/* Desktop & Tablet Horizontal Connected Timeline */}
        <div className="relative hidden md:block">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[7%] right-[7%] top-[40px] h-[3px] rounded-full bg-[#DBEAFE]"
          >
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-7 gap-3">
            {CLASS_STAGES.map((stage, index) => (
              <ClassStageCard
                key={stage.id}
                stage={stage}
                isSelected={index === selectedIndex}
                isReached={index <= selectedIndex}
                onSelect={() => setSelectedIndex(index)}
                layout="horizontal"
              />
            ))}
          </div>
        </div>

        {/* Mobile Vertical Connected Timeline */}
        <div className="relative space-y-2.5 md:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[35px] top-6 w-[2px] bg-[#DBEAFE]"
          />
          {CLASS_STAGES.map((stage, index) => (
            <div key={stage.id} className="relative z-10">
              <ClassStageCard
                stage={stage}
                isSelected={index === selectedIndex}
                isReached={index <= selectedIndex}
                onSelect={() => setSelectedIndex(index)}
                layout="vertical"
              />
            </div>
          ))}
        </div>

        {/* Active Class Detailed Stage Panel */}
        <AnimatePresence mode="wait">
          <ClassDetailPanel
            key={selectedStage.id}
            stage={selectedStage}
            stageIndex={selectedIndex}
            totalStages={CLASS_STAGES.length}
            onPrevious={handlePrevious}
            onNext={handleNext}
          />
        </AnimatePresence>
      </Container>
    </section>
  );
}
