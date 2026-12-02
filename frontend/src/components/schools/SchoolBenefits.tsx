import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Brain, Code2, Cpu, Layers, Lightbulb } from 'lucide-react';
import { SCHOOL_BENEFITS, type SchoolBenefitItem } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const BENEFIT_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.orange,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.green,
  DOMAIN_ACCENTS.pink,
];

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
    <section className="border-y border-[#E2E8F0] bg-gradient-to-br from-[#F0FDF4] via-[#F0FDFF] to-[#F5F9FF] py-16 sm:py-20 lg:py-24">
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
            const style = BENEFIT_ACCENTS[index % BENEFIT_ACCENTS.length];

            return (
              <StaggerItem key={benefit.id}>
                <div
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-4 pt-0.5">
                    <div className="flex items-center justify-between">
                      <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} transition-all duration-250 ${style.iconHoverBg}`}>
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className={`font-mono text-xs font-bold tabular-nums ${style.textAccent}`}>
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{benefit.description}</p>
                  </div>

                  <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                    <Link
                      to={benefit.linkPath}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${style.textAccent}`}
                    >
                      <span>{benefit.linkLabel}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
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
