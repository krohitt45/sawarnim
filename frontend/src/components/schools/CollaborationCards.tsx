import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COLLABORATION_OPPORTUNITIES } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const COLLAB_ACCENTS = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.orange,
  DOMAIN_ACCENTS.amber,
  DOMAIN_ACCENTS.green,
];

export function CollaborationCards() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Collaboration Opportunities"
            title="Multiple Ways to Bring Technology Learning Into Your School."
            description="Every school has distinct facilities and goals. Explore four practical starting points—final delivery arrangements are always discussed and confirmed together."
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {COLLABORATION_OPPORTUNITIES.map((item, idx) => {
            const style = COLLAB_ACCENTS[idx % COLLAB_ACCENTS.length];
            return (
              <StaggerItem key={item.id}>
                <Link
                  to={item.path}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border ${style.border} ${style.cardBg} p-7 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-4 pt-1">
                    <span className={`inline-flex rounded-full px-3 py-1 font-mono text-xs font-bold ${style.iconBg} ${style.iconText}`}>
                      {item.label}
                    </span>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                      {item.description}
                    </p>

                    <ul className="space-y-2 border-t border-[#E2E8F0] pt-4">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                        >
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.textAccent}`}
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#E2E8F0] pt-4">
                    <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${style.textAccent}`}>
                      <span>{item.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
