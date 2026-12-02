import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, GraduationCap, Gauge } from 'lucide-react';
import type { ProjectDetailData } from '../../data/projectsShowcase';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

interface ProjectLearningOutcomesProps {
  project: ProjectDetailData;
}

export function ProjectLearningOutcomes({ project }: ProjectLearningOutcomesProps) {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-14">
        {/* Learning Outcomes */}
        <div className="space-y-8">
          <Reveal>
            <SectionHeading
              eyebrow="Learning Outcomes"
              title="What Students Learn & Practice."
              description="Every hands-on build reinforces conceptual clarity, creative experimentation, and practical engineering confidence."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.learningOutcomes.map((outcome) => (
              <StaggerItem key={outcome.title}>
                <div className="flex h-full flex-col gap-2.5 rounded-2xl border border-[#E5E7EB] bg-[#F8FBFF] p-6">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                      {outcome.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569]">{outcome.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Possible Applications + Difficulty / Recommended Classes Card */}
        <div className="grid grid-cols-1 gap-8 border-t border-[#E5E7EB] pt-14 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <Reveal>
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                  Real-World Connections
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
                  {project.possibleApplications.heading}
                </h2>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.possibleApplications.items.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#DCE8FF] bg-white p-5 space-y-2"
                >
                  <div className="flex items-center gap-2 text-[#2563EB]">
                    <Compass className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Difficulty & Recommended Classes Summary */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 sm:p-7">
              <div className="space-y-5">
                <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                  Student Fit &amp; Pathway
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DCE8FF]">
                      <Gauge className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">Difficulty</p>
                      <p className="font-display text-sm font-bold text-[#0B1F4B]">
                        {project.difficulty}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DCE8FF]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#64748B]">Recommended Classes</p>
                      <p className="font-display text-sm font-bold text-[#0B1F4B]">
                        {project.recommendedClasses}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#DCE8FF] pt-5">
                <Link
                  to={project.relatedProgramPath}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                >
                  <span>{project.relatedProgramLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <br />
                <Link
                  to="/learning-journey"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#0B1F4B]"
                >
                  <span>View Class 6–12 Learning Journey</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mid-Page Conversion CTA Strip (Required after Learning Section) */}
        <Reveal>
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#DCE8FF] bg-[#EFF6FF]/65 p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="max-w-xl space-y-1.5">
              <p className="text-xs font-semibold text-[#2563EB]">Guided Hands-On Learning</p>
              <h3 className="font-display text-xl font-bold text-[#0B1F4B]">
                Want to explore {project.shortName} with a mentor?
              </h3>
              <p className="text-sm text-[#475569]">
                Book a free demo session to experience how Swarnim Inotecs introduces concepts
                through practical building and experimentation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button to="/enroll" size="md">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/programs" variant="secondary" size="md">
                Explore Programs
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
