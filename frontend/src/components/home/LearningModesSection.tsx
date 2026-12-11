import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { LEARNING_MODES } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

export function LearningModesSection() {
  return (
    <section className="border-y border-[#E2E8F0] bg-[#F8F5FF] py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal direction="left">
          <SectionHeading
            eyebrow="Flexible Learning Formats"
            title="Choose Online Cohorts or Hands-On Offline Labs."
            description="Both learning pathways follow the same engineering-first curriculum—structured so students build confidently whether learning from home or at a studio workbench."
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LEARNING_MODES.map((mode, idx) => {
            const Icon = getProgramIcon(mode.icon);
            const style = idx === 0 ? DOMAIN_ACCENTS.cyan : DOMAIN_ACCENTS.violet;
            return (
              <StaggerItem key={mode.id}>
                <div
                  className={`group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-7 sm:p-8 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-5 pt-1">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} transition-all duration-250 ${style.iconHoverBg}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className={`text-xs font-semibold tracking-wide ${style.textAccent}`}>
                        {mode.eyebrow}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="type-h2 text-[#0F172A]">{mode.label}</h3>
                      <p className="type-body">{mode.summary}</p>
                    </div>

                    <ul className="space-y-2.5 border-t border-[#E2E8F0] pt-5 text-sm text-[#334155]">
                      {mode.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${style.textAccent}`}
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
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}
                    >
                      <span>{mode.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
