import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Brain, Code2, Cpu, Layers, Lightbulb } from 'lucide-react';
import { SCHOOL_BENEFITS, type SchoolBenefitItem } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

function getBenefitIcon(icon: SchoolBenefitItem['icon']) {
  switch (icon) {
    case 'code':
      return Code2;
    case 'bot':
      return Bot;
    case 'cpu':
      return Cpu;
    case 'brain':
      return Brain;
    case 'layers':
      return Layers;
    case 'lightbulb':
      return Lightbulb;
    default:
      return Code2;
  }
}

export function SchoolBenefits() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Why Practical Technology Matters"
            title="Why Schools Need Practical Technology Education."
            description="Introducing hands-on computing, electronics, robotics, and AI awareness helps students connect academic concepts with the systems shaping their future."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SCHOOL_BENEFITS.map((benefit, index) => {
            const Icon = getBenefitIcon(benefit.icon);

            return (
              <StaggerItem key={benefit.id}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-[0_18px_36px_-24px_rgba(11,31,75,0.2)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{benefit.description}</p>
                  </div>

                  <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                    <Link
                      to={benefit.linkPath}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>{benefit.linkLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
