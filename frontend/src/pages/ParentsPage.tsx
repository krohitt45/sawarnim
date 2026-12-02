import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { ParentHero } from '../components/students-parents/ParentHero';
import { ParentBenefits } from '../components/students-parents/ParentBenefits';
import { ParentLearningJourney } from '../components/students-parents/ParentLearningJourney';
import { StudentLearningProcess } from '../components/students-parents/StudentLearningProcess';
import { ParentFAQ } from '../components/students-parents/ParentFAQ';
import { ParentCTA } from '../components/students-parents/ParentCTA';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import {
  PARENT_ECOSYSTEM_ITEMS,
  PARENT_EXPECTATIONS,
  PARENT_PROJECT_EXPLORATION_AREAS,
} from '../data/studentsParents';
import { PROJECTS_CATALOG } from '../data/projectsShowcase';

export function ParentsPage() {
  const sampleProjects = PROJECTS_CATALOG.slice(0, 4);

  return (
    <PageLayout
      title="Practical Technology Learning for Students | Swarnim Inotecs"
      description="Guide for parents and guardians: understand how Swarnim Inotecs introduces Classes 6–12 students to coding, Python, web development, electronics, robotics, IoT, AI, and projects."
    >
      {/* Section 1: Parent Hero */}
      <ParentHero />

      {/* Section 2: Why Practical Technology Learning? */}
      <ParentBenefits />

      {/* Section 3: What Will Your Child Explore? (9-Area Ecosystem) */}
      <section className="bg-[#0B1F4B] py-16 text-white sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-semibold tracking-wide text-[#93C5FD]">
                  Technology Learning Ecosystem
                </p>
                <h2
                  className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  What Will Your Child Explore?
                </h2>
                <p className="text-base leading-relaxed text-[#DBEAFE]/90">
                  A structured breadth of software, hardware, and emerging technology areas—each
                  introduced clearly from fundamentals and connected to real practical builds.
                </p>
              </div>

              <Button
                to="/programs"
                size="md"
                className="self-start bg-white text-[#0B1F4B] hover:bg-[#EFF6FF] lg:self-auto"
              >
                <span>Browse Full Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PARENT_ECOSYSTEM_ITEMS.map((item, index) => (
              <Link
                key={item.id}
                to={item.path}
                className="group flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/15 bg-white/5 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#60A5FA] hover:bg-[#163473]"
              >
                <div className="space-y-2.5">
                  <p className="font-mono text-xs font-semibold text-[#93C5FD] tabular-nums">
                    0{index + 1} · {item.focus}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-[#DBEAFE]/85">{item.summary}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#93C5FD] group-hover:text-white">
                  <span>View Program Details</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 4: Learning According to Age and Class (Phase 4 Progression) */}
      <ParentLearningJourney />

      {/* Section 5: Learning Through Projects */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Meaningful Application"
              title="Learning Becomes Meaningful When Students Build Something."
              description="Practical builds invite students to combine concepts, design, logic, components, programming, testing, and problem solving into creations they genuinely understand."
              action={
                <Button to="/projects" variant="secondary" size="sm">
                  <span>View Student Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          {/* 7 Exploration Dimensions */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#E5E7EB] py-4 text-xs font-semibold text-[#0B1F4B] sm:text-sm">
              <span className="text-[#2563EB]">What Projects Help Students Explore:</span>
              {PARENT_PROJECT_EXPLORATION_AREAS.map((area, index) => (
                <span key={area} className="inline-flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                  )}
                  <span>{area}</span>
                </span>
              ))}
            </div>
          </Reveal>

          {/* 4 Sample Practical Projects */}
          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sampleProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]">
                  <div className="p-3 pb-0">
                    <Link to={project.route} className="block overflow-hidden rounded-xl">
                      <MediaFrame
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackTitle={project.name}
                        aspectClassName="aspect-[4/3]"
                        className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#2563EB]">{project.categoryLabel}</p>
                      <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                        <Link to={project.route}>{project.name}</Link>
                      </h3>
                      <p className="text-xs leading-relaxed text-[#475569]">
                        {project.shortDescription}
                      </p>
                    </div>
                    <Link
                      to={project.route}
                      className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Explore Project</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Section 6: How the Learning Experience Works */}
      <StudentLearningProcess
        eyebrow="Concept-First Methodology"
        title="How the Learning Experience Works."
        description="A calm, repeatable six-step learning rhythm ensures students understand why something works before building and refining their prototypes."
      />

      {/* Section 7: What Parents Can Expect (6 Cards) */}
      <section className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Family Transparency"
              title="What Parents Can Expect."
              description="Clear educational structure designed to nurture curiosity, practical fluency, and thoughtful skill development—without exaggerated promises."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PARENT_EXPECTATIONS.map((item) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-6">
                  <CheckCircle2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-[#0B1F4B]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[#475569]">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Section 8: FAQ for Parents (10 Questions) */}
      <ParentFAQ />

      {/* Section 9: Free Demo Section */}
      <section className="bg-[#EFF6FF]/65 py-14 sm:py-16 border-t border-[#E5E7EB]">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-2.5">
                <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                  Introductory Session
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
                  Explore Before You Decide.
                </h2>
                <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                  Request a demo to understand the learning approach, explore technology activities
                  and discuss the suitable learning pathway.
                </p>
              </div>

              <div className="shrink-0">
                <Button to="/book-demo" size="lg">
                  <span>Book a Free Demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Section 10: Final Parent CTA */}
      <ParentCTA />
    </PageLayout>
  );
}
