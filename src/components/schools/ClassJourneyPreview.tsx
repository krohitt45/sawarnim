import { ArrowRight } from 'lucide-react';
import { CLASS_STAGES } from '../../data/learningJourney';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface ClassJourneyPreviewProps {
  eyebrow?: string;
  title?: string;
  description?: string;
}

export function ClassJourneyPreview({
  eyebrow = 'Grade-Wise Progression',
  title = 'Learning Across Classes 6–12.',
  description = 'Technology depth evolves naturally from Class 6 digital curiosity through coding, web creation, electronics, robotics, IoT, and senior AI capstones.',
}: ClassJourneyPreviewProps) {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#EFF6FF]/55 py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            action={
              <Button to="/learning-journey" variant="secondary" size="sm">
                <span>Explore Learning Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {CLASS_STAGES.map((stage) => (
            <StaggerItem key={stage.id}>
              <div className="flex h-full flex-col justify-between gap-3 rounded-2xl border border-[#DCE8FF] bg-white p-4 transition-colors hover:border-[#2563EB]">
                <div className="space-y-2">
                  <p className="font-mono text-xs font-bold text-[#2563EB]">{stage.classLabel}</p>
                  <h3 className="font-display text-sm font-bold text-[#0B1F4B]">
                    {stage.stageName}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#475569]">{stage.theme}</p>
                </div>

                <p className="border-t border-[#F1F5F9] pt-2.5 text-[11px] font-medium text-[#64748B]">
                  {stage.topics.slice(0, 2).join(' · ')}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
