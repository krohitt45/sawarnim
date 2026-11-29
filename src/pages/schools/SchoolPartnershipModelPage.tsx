import { CheckCircle2, FileText } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';
import { SchoolsHero } from '../../components/schools/SchoolsHero';
import { PartnershipModelCard } from '../../components/schools/PartnershipModelCard';
import { PartnershipWorkflow } from '../../components/schools/PartnershipWorkflow';
import { SchoolCTA } from '../../components/schools/SchoolCTA';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../../components/animations/StaggerContainer';
import {
  PARTNERSHIP_COLLABORATION_WORKFLOW,
  PARTNERSHIP_MODELS,
  REQUIREMENT_DISCUSSION_TOPICS,
} from '../../data/schoolsPartnership';

export function SchoolPartnershipModelPage() {
  return (
    <PageLayout
      title="Institutional Collaboration | Swarnim Inotecs"
      description="Explore Swarnim Inotecs' proposed school collaboration approaches, consultative requirement discovery process, and transparent five-step partnership workflow."
    >
      <SchoolsHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Schools', path: '/schools' },
          { label: 'Partnership Model' },
        ]}
        eyebrow="Institutional Collaboration Framework"
        headline="Building Stronger Technology Learning Opportunities Together."
        subheading="Flexible, consultative collaboration models designed to adapt to your institution’s student groups, existing facilities, and long-term STEM vision."
        primaryCtaLabel="Start a Partnership Discussion"
        primaryCtaPath="/schools/contact"
        secondaryCtaLabel="Explore School Programs"
        secondaryCtaPath="/schools/technology-programs"
        metadata={[
          '4 Proposed Approaches',
          'Consultative Discovery',
          'Mutually Agreed Scope',
        ]}
        image="/src/assets/images/schools_stem_studio_1795880514165.jpg"
        imageAlt="Modern school technology classroom configured for structured computing and practical project collaboration"
        imageCaptionTitle="Consultative Institutional Collaboration"
        imageCaptionDetail="Tailored to each school’s facilities & goals"
      />

      {/* 4 Proposed Collaboration Models */}
      <section className="bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Proposed Collaboration Approaches"
              title="Four Flexible Ways Institutions Can Explore Collaboration."
              description="These four models represent proposed starting frameworks—not rigid commercial packages. Schools may focus on a single approach or combine elements based on mutual consultation."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PARTNERSHIP_MODELS.map((model) => (
              <StaggerItem key={model.number}>
                <PartnershipModelCard model={model} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* How We Understand Your School's Requirements */}
      <section className="border-y border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Consultative Discovery"
              title="How We Understand Your School’s Requirements."
              description="Every school operates with its own timetable, infrastructure, and learning priorities. Before proposing any plan, we review six foundational factors together."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REQUIREMENT_DISCUSSION_TOPICS.map((topic) => (
              <StaggerItem key={topic.title}>
                <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-6">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                      {topic.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{topic.detail}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 5-Step Institutional Collaboration Workflow */}
      <PartnershipWorkflow
        showCollaborators={false}
        eyebrow="Step-by-Step Workflow"
        title="From First Inquiry to Thoughtful Implementation."
        description="A transparent five-step path ensures clarity for principals, directors, faculty, and coordinators at every stage."
        steps={PARTNERSHIP_COLLABORATION_WORKFLOW}
        disclaimer=""
      />

      {/* Explicit Transparency / Separate Agreement Notice */}
      <section className="border-t border-[#E5E7EB] bg-[#F8FBFF] py-14 sm:py-16">
        <Container>
          <Reveal>
            <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                    Clarity &amp; Governance
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0B1F4B] sm:text-2xl">
                    Scope, Delivery, Schedule &amp; Commercial Terms Are Always Agreed Separately.
                  </h2>
                  <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                    Information shared on this website is intended to introduce Swarnim
                    Inotecs&apos; educational focus and proposed collaboration formats. Submitting
                    an inquiry does not create a commercial contract or commitment. Final program
                    scope, delivery mode (online or offline), scheduling, infrastructure readiness,
                    and financial terms are evaluated and confirmed only through separate mutual
                    written agreement between the institution and Swarnim Inotecs.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <SchoolCTA
        eyebrow="Swarnim Inotecs · Institutional Partnership"
        headline="Ready to Explore What Works Best for Your Campus?"
        description="Share your school’s context and priorities to open a consultative conversation with Swarnim Inotecs."
        primaryLabel="Start a Partnership Discussion"
        primaryTo="/schools/contact"
        secondaryLabel="Explore Robotics Lab Concept"
        secondaryTo="/schools/robotics-lab"
      />
    </PageLayout>
  );
}
