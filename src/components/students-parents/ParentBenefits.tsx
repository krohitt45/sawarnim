import { CheckCircle2 } from 'lucide-react';
import {
  PARENT_EDUCATIONAL_VALUES,
  PARENT_SPECTRUM_STAGES,
} from '../../data/studentsParents';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export function ParentBenefits() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Why Practical Technology Learning?"
            title="Moving From Passive Screen Time to Active Understanding."
            description="Children already grow up surrounded by apps, algorithms, and automated devices. Practical technology education shifts their relationship with tools—from passive consumption to informed creation."
          />
        </Reveal>

        {/* 3-Stage Spectrum: Consuming -> Understanding -> Creating */}
        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {PARENT_SPECTRUM_STAGES.map((item, index) => (
            <StaggerItem key={item.title}>
              <div
                className={
                  index === 2
                    ? 'flex h-full flex-col gap-3 rounded-3xl border border-[#2563EB]/40 bg-[#EFF6FF]/65 p-7'
                    : 'flex h-full flex-col gap-3 rounded-3xl border border-[#E5E7EB] bg-[#F8FBFF] p-7'
                }
              >
                <p className="font-mono text-xs font-bold text-[#2563EB]">{item.stage}</p>
                <h3 className="font-display text-xl font-bold text-[#0B1F4B]">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Educational Value Strip */}
        <Reveal>
          <div className="rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-2.5 lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                  Lasting Habits of Mind
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B]">
                  Educational Value Beyond Any Single Tool.
                </h3>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Specific programming languages and hardware boards evolve over time, so our
                  focus stays anchored on foundational thinking habits students carry across
                  academics and everyday problem solving.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {PARENT_EDUCATIONAL_VALUES.map((value) => (
                  <div
                    key={value}
                    className="flex items-center gap-2.5 rounded-xl border border-[#DCE8FF] bg-white px-4 py-3 text-sm font-semibold text-[#0B1F4B]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span className="capitalize">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
