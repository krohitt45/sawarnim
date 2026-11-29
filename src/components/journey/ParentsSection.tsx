import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { PARENT_BENEFITS } from '../../data/learningJourney';

export function ParentsSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="For Parents & Students"
            title="A Journey of Skills. Confidence. Curiosity."
            description="Technology learning helps students explore their interests, develop problem-solving abilities, build confidence and understand the possibilities of the future."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PARENT_BENEFITS.map((benefit, index) => (
            <StaggerItem key={benefit.title}>
              <div className="h-full rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:bg-[#F8FAFF]">
                <p className="font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                  0{index + 1}
                </p>
                <h3 className="mt-3 type-h4 text-[#0B1F4B]">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {benefit.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
