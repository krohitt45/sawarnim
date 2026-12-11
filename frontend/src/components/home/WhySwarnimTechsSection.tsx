import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { WHY_SWARNIM_INOTECS_PILLARS } from '../../data/homepage';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const PILLAR_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
];

export function WhySwarnimInotecsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <Reveal direction="left" className="lg:col-span-5 space-y-4">
            <SectionHeading
              eyebrow="Why Swarnim Inotecs"
              title="Built like an engineering studio, not a traditional coaching class."
              description="Parents trust our structured progression. Students stay engaged because every session leads to something real they built themselves."
            />
          </Reveal>

          <StaggerContainer className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {WHY_SWARNIM_INOTECS_PILLARS.map((pillar, idx) => {
              const style = PILLAR_ACCENTS[idx % PILLAR_ACCENTS.length];
              return (
                <StaggerItem key={pillar.number}>
                  <div
                    className={`relative h-full overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${style.iconBg} ${style.iconText}`}>
                      {pillar.number}
                    </span>
                    <h3 className="mt-3.5 type-h4 text-[#0F172A]">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}

export const WhySwarnimTechsSection = WhySwarnimInotecsSection;
