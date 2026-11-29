import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { LEARNING_MODES } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';

export function LearningModesSection() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Flexible Learning Formats"
            title="Choose Online Cohorts or Hands-On Offline Labs."
            description="Both learning pathways follow the same engineering-first curriculum—structured so students build confidently whether learning from home or at a studio workbench."
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LEARNING_MODES.map((mode) => {
            const Icon = getProgramIcon(mode.icon);
            return (
              <StaggerItem key={mode.id}>
                <div className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#DCE8FF] bg-white p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-[0_18px_36px_-22px_rgba(37,99,235,0.28)]">
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F3F7FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                        {mode.eyebrow}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="type-h2 text-[#0B1F4B]">{mode.label}</h3>
                      <p className="type-body">{mode.summary}</p>
                    </div>

                    <ul className="space-y-2.5 border-t border-[#E5E7EB] pt-5 text-sm text-[#334155]">
                      {mode.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Link
                      to={mode.path}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>{mode.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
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
