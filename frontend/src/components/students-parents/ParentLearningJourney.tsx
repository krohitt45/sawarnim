import { ArrowRight } from 'lucide-react';
import { CLASS_STAGES } from '../../data/learningJourney';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export function ParentLearningJourney() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Learning According to Age & Class"
            title="A Learning Journey Designed to Grow With Students."
            description="Concepts and projects evolve steadily from Class 6 through Class 12. Every learner brings their own pace and starting point, so pathways adapt thoughtfully rather than forcing identical timelines."
            action={
              <Button to="/learning-journey" variant="secondary" size="sm">
                <span>Explore Class-Wise Learning Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {CLASS_STAGES.map((stage) => (
            <StaggerItem key={stage.id}>
              <div className="flex h-full flex-col justify-between gap-3.5 rounded-2xl border border-[#DCE8FF] bg-white p-4 transition-colors hover:border-[#2563EB]">
                <div className="space-y-2">
                  <p className="font-mono text-xs font-bold text-[#2563EB]">{stage.classLabel}</p>
                  <h3 className="font-display text-sm font-bold text-[#0B1F4B]">
                    {stage.stageName}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#475569]">{stage.theme}</p>
                </div>

                <div className="border-t border-[#F1F5F9] pt-2.5 space-y-1">
                  <p className="text-[11px] font-medium text-[#64748B]">
                    {stage.topics.slice(0, 2).join(' · ')}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal>
          <p className="text-xs leading-relaxed text-[#64748B]">
            Note: Class-wise themes indicate a suggested progression across Classes 6–12. Students
            explore topics at a comfortable individual pace depending on prior exposure and chosen
            tracks.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
