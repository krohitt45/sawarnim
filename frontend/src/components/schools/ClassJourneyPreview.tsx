import { ArrowRight } from 'lucide-react';
import { CLASS_STAGES } from '../../data/learningJourney';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const STAGE_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.amber,
  DOMAIN_ACCENTS.orange,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.pink,
];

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
    <section className="border-y border-[#E2E8F0] bg-gradient-to-br from-[#F5F9FF] via-[#F8F5FF] to-[#F0FDFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            description={description}
            action={
              <Button to="/learning-journey" variant="secondary" size="sm">
                <span>Explore Learning Journey</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7">
          {CLASS_STAGES.map((stage, idx) => {
            const style = STAGE_ACCENTS[idx % STAGE_ACCENTS.length];
            return (
              <StaggerItem key={stage.id}>
                <div
                  className={`relative flex h-full flex-col justify-between gap-3 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-4 transition-all duration-250 hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-2 pt-0.5">
                    <span className={`inline-flex rounded-full px-2 py-0.5 font-mono text-[11px] font-bold ${style.iconBg} ${style.iconText}`}>
                      {stage.classLabel}
                    </span>
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      {stage.stageName}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#475569]">{stage.theme}</p>
                  </div>

                  <p className="border-t border-[#E2E8F0] pt-2.5 text-[11px] font-medium text-[#64748B]">
                    {stage.topics.slice(0, 2).join(' · ')}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
