import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { COLLABORATION_OPPORTUNITIES } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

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
          {COLLABORATION_OPPORTUNITIES.map((item) => (
            <StaggerItem key={item.id}>
              <Link
                to={item.path}
                className="group flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-white hover:shadow-[0_22px_45px_-28px_rgba(11,31,75,0.22)]"
              >
                <div className="space-y-4">
                  <p className="font-mono text-xs font-bold text-[#2563EB]">{item.label}</p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                    {item.description}
                  </p>

                  <ul className="space-y-2 border-t border-[#DCE8FF] pt-4">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-xs font-medium text-[#334155]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-[#E5E7EB] pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                    <span>{item.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
