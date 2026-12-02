import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CLASS_PROJECT_RECOMMENDATIONS } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

export function ProjectsByClass() {
  return (
    <section className="border-t border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="Age-Aligned Progression"
            title="Projects Grow With Your Curiosity."
            description="From early coding experiments in middle school to autonomous robots and capstone systems in senior classes, every stage meets learners right where they are."
            action={
              <Button to="/learning-journey" variant="secondary" size="sm">
                <span>Explore Learning Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CLASS_PROJECT_RECOMMENDATIONS.map((group) => (
            <StaggerItem key={group.classRange}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-all duration-200 hover:border-[#2563EB]">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="font-mono text-xs font-bold text-[#2563EB]">
                      {group.classRange}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                      {group.stageLabel}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569]">{group.summary}</p>

                  <div className="space-y-1.5 border-t border-[#F1F5F9] pt-4">
                    <p className="text-xs font-semibold text-[#0B1F4B]">Typical Project Focus</p>
                    <p className="text-xs leading-relaxed text-[#64748B]">
                      {group.focusAreas.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link
                    to={group.recommendedProjectRoute}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>{group.recommendedProjectName}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
