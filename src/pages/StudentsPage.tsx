import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { StudentHero } from '../components/students-parents/StudentHero';
import { StudentTechnologyCards } from '../components/students-parents/StudentTechnologyCards';
import { StudentProjectGallery } from '../components/students-parents/StudentProjectGallery';
import { StudentJourneyPreview } from '../components/students-parents/StudentJourneyPreview';
import { StudentLearningProcess } from '../components/students-parents/StudentLearningProcess';
import { StudentCTA } from '../components/students-parents/StudentCTA';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import {
  STUDENT_BENEFITS,
  STUDENT_PROGRESSION_STEPS,
} from '../data/studentsParents';
import { PROJECTS_CATALOG } from '../data/projectsShowcase';

export function StudentsPage() {
  const featuredProject = PROJECTS_CATALOG[0];

  return (
    <PageLayout
      title="Explore Technology & Build Projects | Swarnim Inotecs"
      description="For students in Classes 6–12: explore coding, robotics, electronics, IoT, web development, and AI through hands-on technology projects at Swarnim Inotecs."
    >
      {/* Section 1: Student Hero */}
      <StudentHero />

      {/* Section 2: Technology Is More Than Using a Computer */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Creator Mindset"
              title="Don’t Just Use Technology. Understand It. Build It."
              description="Every app, website, sensor, robot, and intelligent system started with curiosity. Go behind the screen to see how computers, code, circuits, AI, and connected devices work together."
            />
          </Reveal>

          {/* Visual Progression: USE -> EXPLORE -> UNDERSTAND -> BUILD -> INNOVATE */}
          <StaggerContainer className="grid grid-cols-1 gap-4 md:grid-cols-5">
            {STUDENT_PROGRESSION_STEPS.map((item, index) => (
              <StaggerItem key={item.label}>
                <div
                  className={
                    index === STUDENT_PROGRESSION_STEPS.length - 1
                      ? 'flex h-full flex-col gap-3 rounded-2xl border border-[#2563EB] bg-[#0B1F4B] p-5 text-white'
                      : 'flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-5 transition-colors hover:border-[#2563EB] hover:bg-white'
                  }
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={
                        index === STUDENT_PROGRESSION_STEPS.length - 1
                          ? 'font-mono text-xs font-bold text-[#93C5FD] tabular-nums'
                          : 'font-mono text-xs font-bold text-[#2563EB] tabular-nums'
                      }
                    >
                      {item.step}
                    </span>
                    {index < STUDENT_PROGRESSION_STEPS.length - 1 && (
                      <ArrowRight
                        className="hidden h-4 w-4 text-[#93C5FD] md:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <h3
                    className={
                      index === STUDENT_PROGRESSION_STEPS.length - 1
                        ? 'font-display text-lg font-bold text-white'
                        : 'font-display text-lg font-bold text-[#0B1F4B]'
                    }
                  >
                    {item.label}
                  </h3>
                  <p
                    className={
                      index === STUDENT_PROGRESSION_STEPS.length - 1
                        ? 'text-xs leading-relaxed text-[#DBEAFE]/90'
                        : 'text-xs leading-relaxed text-[#475569]'
                    }
                  >
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Section 3: What Can You Learn? (9 Programs) */}
      <StudentTechnologyCards />

      {/* Section 4: What Can You Build? (8 Phase 5 Projects) */}
      <StudentProjectGallery />

      {/* Section 5: Your Learning Journey (Class 6–12 Interactive Preview) */}
      <StudentJourneyPreview />

      {/* Section 6: How You Learn (6-Step Process) */}
      <StudentLearningProcess />

      {/* Section 7: Student Benefits (8 Cards) */}
      <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Why Build Early"
              title="Skills & Habits You Grow Along the Way."
              description="Practical exploration strengthens how you think, debug, experiment, and bring creative ideas to life."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDENT_BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-colors hover:border-[#2563EB]">
                  <CheckCircle2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                    {benefit.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#475569]">{benefit.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Section 8: Featured Student Project Showcase Spotlight */}
      {featuredProject && (
        <section className="bg-white py-16 sm:py-20 lg:py-24">
          <Container>
            <Reveal>
              <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div className="lg:col-span-6">
                  <Link
                    to={featuredProject.route}
                    className="block overflow-hidden rounded-2xl border border-[#DCE8FF] bg-white p-2.5"
                  >
                    <MediaFrame
                      src={featuredProject.image}
                      alt={featuredProject.imageAlt}
                      fallbackTitle={featuredProject.name}
                      aspectClassName="aspect-[16/10]"
                      className="rounded-xl"
                    />
                  </Link>
                </div>

                <div className="space-y-5 lg:col-span-6">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Featured Student Project Spotlight</span>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#64748B]">
                      {featuredProject.categoryLabel} · {featuredProject.difficulty}
                    </p>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
                      {featuredProject.name}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
                    {featuredProject.overviewDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <Button to="/projects" size="md">
                      <span>Explore Projects</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button to={featuredProject.route} variant="secondary" size="md">
                      <span>Inspect This Build</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      )}

      {/* Section 9: Free Demo CTA */}
      <StudentCTA
        variant="soft"
        eyebrow="Try It First"
        headline="Curious About What You’ll Learn?"
        description="Explore the learning experience before deciding where to begin."
        primaryLabel="Book a Free Demo"
        primaryTo="/book-demo"
        secondaryLabel="Submit an Inquiry"
        secondaryTo="/enroll"
      />

      {/* Section 10: Final Student CTA */}
      <StudentCTA
        variant="navy"
        eyebrow="Swarnim Inotecs · Don't Just Learn Technology. Build It."
        headline="Your Technology Journey Starts With Curiosity."
        description="Explore our hands-on technology programs across Classes 6–12 or request a free demo session to see where your ideas can take you."
        primaryLabel="Explore Programs"
        primaryTo="/programs"
        secondaryLabel="Book a Free Demo"
        secondaryTo="/book-demo"
      />
    </PageLayout>
  );
}
