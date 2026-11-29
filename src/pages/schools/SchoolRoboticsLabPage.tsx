import { Cpu, Info, Layers, Lightbulb } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';
import { SchoolsHero } from '../../components/schools/SchoolsHero';
import { SchoolProjectGallery } from '../../components/schools/SchoolProjectGallery';
import { LearningProcess } from '../../components/schools/LearningProcess';
import { RoboticsLabVisual } from '../../components/schools/RoboticsLabVisual';
import { SchoolFAQ } from '../../components/schools/SchoolFAQ';
import { SchoolCTA } from '../../components/schools/SchoolCTA';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../../components/animations/StaggerContainer';
import {
  ROBOTICS_LAB_FAQS,
  ROBOTICS_LAB_LEARNING_AREAS,
  ROBOTICS_LAB_PROCESS,
  SCHOOL_PROJECT_CARDS,
} from '../../data/schoolsPartnership';

const ROBOTICS_LAB_PROJECT_SLUGS = new Set([
  'robot-car',
  'obstacle-avoiding-robot',
  'rain-detection',
  'smart-irrigation',
  'fire-detection',
]);

const LAB_DISCUSSION_POINTS = [
  {
    title: 'Available Campus Space',
    detail:
      'Whether starting inside an existing computer lab, science room, or a dedicated innovation corner.',
  },
  {
    title: 'Target Student Grades',
    detail:
      'Selecting age-appropriate kits and project complexity across middle school and senior secondary classes.',
  },
  {
    title: 'Safety & Low-Voltage Standards',
    detail:
      'Focusing on beginner-friendly solderless breadboards, supervised low-voltage components, and safe testing habits.',
  },
  {
    title: 'Phased Implementation Scope',
    detail:
      'Starting with focused introductory modules or planning a broader lab initiative only after mutual alignment.',
  },
];

export function SchoolRoboticsLabPage() {
  const labProjects = SCHOOL_PROJECT_CARDS.filter((project) =>
    ROBOTICS_LAB_PROJECT_SLUGS.has(project.slug),
  );

  return (
    <PageLayout
      title="Robotics & Innovation Learning | Swarnim Inotecs"
      description="Explore the Swarnim Inotecs Robotics & Innovation Lab concept for schools—combining safe low-voltage electronics, sensors, microcontrollers, IoT, robotics, and coding for Classes 6–12."
    >
      <SchoolsHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Schools', path: '/schools' },
          { label: 'Robotics Lab' },
        ]}
        eyebrow="Robotics & Innovation Lab Concept"
        headline="Turn Curiosity Into Creation."
        subheading="A proposed hands-on robotics, electronics, and innovation lab concept designed to help school students experiment with circuits, sensors, microcontrollers, and working prototypes."
        primaryCtaLabel="Discuss a Robotics Lab Concept"
        primaryCtaPath="/schools/contact"
        secondaryCtaLabel="Explore School Workshops"
        secondaryCtaPath="/schools/workshops"
        metadata={[
          'Proposed Institutional Concept',
          'Safe Low-Voltage Prototyping',
          'Classes 6–12 Exploration',
        ]}
        image="/src/assets/images/schools_robotics_lab_concept_1795889813761.jpg"
        imageAlt="Conceptual modern school robotics and electronics innovation studio with collaborative benches, sensor kits, and educational rovers"
        imageCaptionTitle="Robotics & Innovation Lab Concept"
        imageCaptionDetail="Tailored collaboratively to school facilities"
      />

      {/* Concept Overview & Why Hands-On Matters */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal className="space-y-5 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Concept Overview
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#0B1F4B] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                What a School Robotics &amp; Innovation Lab Enables.
              </h2>
              <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
                A Robotics &amp; Innovation Lab is a dedicated learning environment where textbook
                concepts in physics, mathematics, logic, and computing come alive. Instead of only
                reading diagrams, students wire safe circuits, calibrate sensors, write control
                code, and observe how physical systems respond in real time.
              </p>
              <p className="text-base leading-relaxed text-[#475569]">
                Through guided exploration, learners develop engineering discipline: breaking down
                unfamiliar problems, testing hypotheses patiently, troubleshooting wiring or code
                errors, and communicating how their prototypes work.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between gap-6 rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 sm:p-8">
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5 text-[#2563EB]">
                    <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-wide">
                      Transparent Concept Scope
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0B1F4B]">
                    Designed Collaboratively — Not One-Size-Fits-All
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    This page outlines Swarnim Inotecs&apos; proposed Robotics &amp; Innovation Lab
                    learning vision for schools exploring practical STEM spaces. Every lab concept
                    is discussed around your institution&apos;s existing rooms, grade levels, and
                    academic priorities—without fixed pre-packaged claims or hidden assumptions.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-[#DCE8FF] pt-5 text-xs">
                  <div className="rounded-xl bg-white p-3.5 border border-[#DCE8FF]">
                    <Cpu className="mb-1.5 h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <p className="font-semibold text-[#0B1F4B]">Safe Low-Voltage</p>
                    <p className="mt-0.5 text-[#64748B]">Beginner breadboards &amp; modules</p>
                  </div>
                  <div className="rounded-xl bg-white p-3.5 border border-[#DCE8FF]">
                    <Lightbulb className="mb-1.5 h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <p className="font-semibold text-[#0B1F4B]">Project-Driven</p>
                    <p className="mt-0.5 text-[#64748B]">Sense, program, test &amp; refine</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 7 Learning Areas Inside the Lab Concept */}
      <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Core Lab Domains"
              title="Seven Connected Learning Areas Inside the Lab."
              description="Students build fluency across electronics, sensing, mechanical motion, microcontroller logic, IoT automation, and structured programming."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ROBOTICS_LAB_LEARNING_AREAS.map((area, index) => (
              <StaggerItem key={area.title}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-colors hover:border-[#2563EB]">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                      0{index + 1}
                    </span>
                    <Layers className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1F4B]">{area.title}</h3>
                  <p className="text-sm leading-relaxed text-[#475569]">{area.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Example Projects Students Explore (5 Robotics / Sensor / IoT Prototypes) */}
      <SchoolProjectGallery
        eyebrow="Example Lab Prototypes"
        title="Five Practical Prototypes Students Explore."
        description="Each build connects core concepts in electronics, sensors, mechanics, and programming inside a safe, supervised classroom setting."
        projects={labProjects}
      />

      {/* 6-Step Lab Learning Cycle */}
      <LearningProcess
        eyebrow="Hands-On Methodology"
        title="How Students Work Inside the Lab."
        description="A six-stage practical workflow guides students from understanding fundamental principles to wiring, programming, testing, and iterating."
        steps={ROBOTICS_LAB_PROCESS}
      />

      {/* Architectural Visualization + 5 Environment Elements */}
      <RoboticsLabVisual />

      {/* School Collaboration Discussion Section */}
      <section className="border-t border-[#E5E7EB] bg-[#0B1F4B] py-16 text-white sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#93C5FD]">
                Institutional Discovery
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                What We Discuss Before Designing a Lab Plan.
              </h2>
              <p className="text-base leading-relaxed text-[#DBEAFE]/90">
                Before any setup or collaboration is finalized, we work with school leadership to
                understand campus realities and student goals.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LAB_DISCUSSION_POINTS.map((point, index) => (
              <div
                key={point.title}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 space-y-2.5"
              >
                <p className="font-mono text-xs font-bold text-[#93C5FD] tabular-nums">
                  0{index + 1}
                </p>
                <h3 className="font-display text-base font-bold text-white">{point.title}</h3>
                <p className="text-sm leading-relaxed text-[#DBEAFE]/85">{point.detail}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SchoolFAQ
        eyebrow="Robotics Lab FAQ"
        title="Common Questions About Our Lab Concept."
        description="Clear, honest answers about concept readiness, student safety, and how institutional discussions work."
        faqs={ROBOTICS_LAB_FAQS}
      />

      <SchoolCTA
        eyebrow="Swarnim Inotecs · Robotics & Innovation"
        headline="Interested in Exploring a Robotics & Innovation Space?"
        description="Start an exploratory conversation with our team to discuss how robotics, sensors, and hands-on prototyping can support your students."
        primaryLabel="Discuss a Robotics Lab Concept"
        primaryTo="/schools/contact"
        secondaryLabel="Explore Partnership Models"
        secondaryTo="/schools/partnership-model"
      />
    </PageLayout>
  );
}
