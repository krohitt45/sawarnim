import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { WHY_SWARNIM_INOTECS_PILLARS } from '../../data/homepage';

export function WhySwarnimInotecsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5 space-y-4">
            <SectionHeading
              eyebrow="Why Swarnim Inotecs"
              title="Built like an engineering studio, not a traditional coaching class."
              description="Parents trust our structured progression. Students stay engaged because every session leads to something real they built themselves."
            />
          </Reveal>

          <StaggerContainer className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {WHY_SWARNIM_INOTECS_PILLARS.map((pillar) => (
              <StaggerItem key={pillar.number}>
                <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-[0_12px_28px_-18px_rgba(11,31,75,0.14)]">
                  <p className="font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                    {pillar.number}
                  </p>
                  <h3 className="mt-3 type-h4 text-[#0B1F4B]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}

export const WhySwarnimTechsSection = WhySwarnimInotecsSection;
