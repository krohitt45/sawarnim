import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, Check, Cpu, Monitor, Wrench } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { Reveal } from '../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import { FloatingElement } from '../components/animations/FloatingElement';
import { TechnologyIllustration } from '../components/programs/TechnologyIllustration';
import { ProgramCard } from '../components/programs/ProgramCard';
import { ProgramCTA } from '../components/programs/ProgramCTA';
import { PROGRAMS_DATA } from '../data/programs';
import { PROJECT_PREVIEWS } from '../data/projects';
import { getProgramIcon } from '../lib/icons';
import { DOMAIN_ACCENTS, getProgramAccent, getProjectAccent } from '../lib/themeAccents';
import { cn } from '../lib/cn';

type DomainFilter = 'all' | 'software' | 'hardware' | 'ai-innovation';

const FILTER_OPTIONS: Array<{ id: DomainFilter; label: string }> = [
  { id: 'all', label: 'All 8 Domains' },
  { id: 'software', label: 'Software & Web' },
  { id: 'hardware', label: 'Hardware & Robotics' },
  { id: 'ai-innovation', label: 'AI & Innovation' },
];

const JOURNEY_START_CARDS = [
  {
    stage: '01',
    title: 'Technology Explorer',
    classes: 'Classes 6–7',
    items: [
      'Computer fundamentals',
      'Digital awareness',
      'Basic coding',
      'Creative technology activities',
    ],
  },
  {
    stage: '02',
    title: 'Young Creator',
    classes: 'Classes 8–9',
    items: ['Python', 'Web development', 'Logic & electronics', 'Mini projects'],
  },
  {
    stage: '03',
    title: 'Technology Innovator',
    classes: 'Class 10',
    items: ['Programming', 'Robotics & IoT', 'Automation', 'Real-world projects'],
  },
  {
    stage: '04',
    title: 'Future Technologist',
    classes: 'Classes 11–12',
    items: ['Advanced coding', 'Artificial intelligence', 'Software projects', 'Innovation & portfolio'],
  },
];

const SOFTWARE_BUILD_PREVIEWS = [
  {
    title: 'Web Applications',
    category: 'HTML · CSS · JavaScript',
    description: 'Responsive personal portfolios, landing pages, and interactive browser tools.',
    path: '/programs/web-development',
  },
  {
    title: 'Python Projects',
    category: 'Programming & Logic',
    description: 'Calculators, quiz engines, logic games, and structured study helpers built in Python.',
    path: '/programs/coding',
  },
  {
    title: 'Smart Devices',
    category: 'Electronics & IoT',
    description: 'Sensor-driven automation prototypes bridging microcontrollers and everyday environments.',
    path: '/programs/electronics',
  },
];

const MODE_CARDS = [
  {
    title: 'Online Learning',
    description: 'Live mentor-led digital cohorts with interactive coding, simulations, and build reviews.',
    path: '/online-learning',
    icon: Monitor,
  },
  {
    title: 'Offline Learning',
    description: 'Dedicated studio workbenches for hands-on circuits, sensors, microcontrollers, and robotics.',
    path: '/offline-learning',
    icon: Cpu,
  },
  {
    title: 'School Programs',
    description: 'Structured Classes 6–12 STEM curriculum integration and campus innovation labs.',
    path: '/schools',
    icon: Building2,
  },
  {
    title: 'Workshops',
    description: 'High-energy weekend and campus maker intensives where students build from scratch.',
    path: '/workshops',
    icon: Wrench,
  },
];

export function ProgramsPage() {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const prefersReducedMotion = useReducedMotion();

  const filteredEcosystem =
    domainFilter === 'all'
      ? PROGRAMS_DATA
      : PROGRAMS_DATA.filter((item) => item.domainGroup === domainFilter);

  const bySlug = (slug: string) => PROGRAMS_DATA.find((item) => item.slug === slug)!;

  return (
    <PageLayout
      title="Technology Programs"
      description="Explore all 8 Swarnim Inotecs technology programs for Classes 6–12: Computer Fundamentals, Coding, Web Development, Networking, Electronics & IoT, Robotics, AI, and Innovation & Projects."
    >
      {/* SECTION 1 — PROGRAM HERO */}
      <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-[#F5F9FF] via-[#F8F5FF]/50 to-white py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 12% 20%, rgba(37,99,235,0.09), transparent 36%), radial-gradient(circle at 88% 18%, rgba(124,58,237,0.10), transparent 36%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(rgba(37, 99, 235, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <Container className="relative z-10">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Programs' }]} />

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <p className="type-label text-[#2563EB]">
                One Curiosity. Many Possibilities.
              </p>
              <h1 className="type-display text-[#0F172A]">
                Explore the World of{' '}
                <span className="text-gradient-primary">Technology.</span>
              </h1>
              <p className="type-body-lg max-w-xl">
                From understanding computers and writing your first code to building robots, smart
                devices and AI-powered projects, discover a learning journey designed for the
                creators of tomorrow.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button to="/learning-journey" size="lg">
                  <span>Explore Learning Paths</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/enroll" variant="secondary" size="lg">
                  Book a Free Demo
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <FloatingElement amplitude={8} duration={6}>
                <TechnologyIllustration variant="overview" />
              </FloatingElement>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* SECTION 2 — INTERACTIVE TECHNOLOGY ECOSYSTEM */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow="Interactive Ecosystem"
                title="Technology Is Connected. So Is Your Learning."
                description="Filter by domain or select any of our 8 core technology tracks to dive into its curriculum, hands-on activities, and projects."
              />

              {/* Functional Segmented Filter Controls */}
              <div
                role="group"
                aria-label="Filter programs by technology domain"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E5E7EB] bg-[#F8FAFF] p-1 self-start lg:self-end"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = domainFilter === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setDomainFilter(option.id)}
                      aria-pressed={isActive}
                      className={cn(
                        'min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer',
                        isActive
                          ? 'bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white shadow-sm'
                          : 'text-[#475569] hover:text-[#0F172A]',
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredEcosystem.map((program) => {
              const Icon = getProgramIcon(program.icon);
              const style = getProgramAccent(program.slug);
              return (
                <Link
                  key={program.slug}
                  to={program.path}
                  className={cn(
                    'group relative flex h-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5',
                    style.cardBg,
                    style.border,
                    style.hoverBorder,
                    style.hoverGradient,
                    style.hoverShadow,
                  )}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="space-y-3.5 pt-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-250',
                          style.iconBg,
                          style.iconText,
                          style.iconHoverBg,
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-medium text-[#64748B]">
                        {program.gradeRange}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="type-h4 text-[#0F172A] transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#64748B] sm:text-sm">
                        {program.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#F1F5F9] pt-3.5 text-xs">
                    <span className="font-medium text-[#64748B]">{program.level}</span>
                    <span className={cn('inline-flex items-center gap-1 font-semibold', style.textAccent)}>
                      <span>Explore</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 3 — ASYMMETRIC PREMIUM PROGRAM CARDS */}
      <section className="border-y border-[#E2E8F0] bg-[#F8F5FF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Program Directory"
              title="Eight Dedicated Tracks. Each Built for Depth."
              description="Every program has its own dedicated page with modules, hands-on activities, project previews, and parent FAQs."
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Row 1: Featured Robotics (7 cols) + Coding (5 cols) */}
            <ProgramCard
              program={bySlug('robotics')}
              variant="dark-featured"
              className="lg:col-span-7"
            />
            <ProgramCard
              program={bySlug('coding')}
              variant="medium"
              className="lg:col-span-5"
            />

            {/* Row 2: Computer Fundamentals (4 cols) + Web Dev (4 cols) + Networking (4 cols) */}
            <ProgramCard
              program={bySlug('computer-fundamentals')}
              variant="compact"
              className="lg:col-span-4"
            />
            <ProgramCard
              program={bySlug('web-development')}
              variant="medium"
              className="lg:col-span-4"
            />
            <ProgramCard
              program={bySlug('networking')}
              variant="compact"
              className="lg:col-span-4"
            />

            {/* Row 3: Featured Electronics & IoT (7 cols) + Artificial Intelligence (5 cols) */}
            <ProgramCard
              program={bySlug('electronics')}
              variant="featured"
              className="lg:col-span-7"
            />
            <ProgramCard
              program={bySlug('artificial-intelligence')}
              variant="medium"
              className="lg:col-span-5"
            />

            {/* Row 4: Full-width Innovation & Projects Studio Banner Card */}
            <ProgramCard
              program={bySlug('innovation-projects')}
              variant="featured"
              className="lg:col-span-12"
            />
          </div>
        </Container>
      </section>

      {/* SECTION 4 — CHOOSE YOUR JOURNEY */}
      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Recommended Starting Points"
              title="Where Would You Like to Start?"
              description="Preview how students typically progress across Classes 6–12. Every learner’s exact path adapts to curiosity and readiness."
              action={
                <Button to="/learning-journey" variant="secondary" size="sm">
                  <span>Explore Learning Journey</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_START_CARDS.map((card) => (
              <StaggerItem key={card.stage}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45 hover:shadow-[0_14px_30px_-20px_rgba(11,31,75,0.16)]">
                  <div>
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-[#2563EB]">{card.classes}</span>
                      <span className="font-mono tabular-nums text-[#94A3B8]">
                        Stage {card.stage}
                      </span>
                    </div>
                    <h3 className="mt-3 type-h3 text-[#0B1F4B]">{card.title}</h3>
                    <ul className="mt-4 space-y-2 border-t border-[#F1F5F9] pt-4 text-sm text-[#475569]">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal className="flex justify-center">
            <Button to="/learning-journey" size="md">
              <span>Explore Learning Journey</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* SECTION 5 — PROJECT-BASED LEARNING */}
      <section className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Project-Based Learning"
              title="You Learn It. Then You Build It."
              description="Across hardware labs and software sessions, students apply concepts directly to working prototypes."
              action={
                <Button to="/projects" variant="secondary" size="sm">
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          {/* Hardware Image Gallery */}
          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_PREVIEWS.map((project) => {
              const style = getProjectAccent(project.domain);
              return (
                <StaggerItem key={project.id}>
                  <Link
                    to="/projects"
                    className={cn(
                      'group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5',
                      style.border,
                      style.hoverBorder,
                      style.hoverShadow,
                    )}
                  >
                    <div className="p-2.5 pb-0">
                      <div className="overflow-hidden rounded-xl">
                        <MediaFrame
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fallbackTitle={project.title}
                          aspectClassName="aspect-[4/3]"
                        />
                      </div>
                    </div>
                    <div className="p-5 space-y-1.5">
                      <p className={cn('text-xs font-semibold', style.textAccent)}>{project.domain}</p>
                      <h3 className="type-h4 text-[#0F172A] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {/* Software & Smart Systems Project Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {SOFTWARE_BUILD_PREVIEWS.map((item, idx) => {
              const style = [DOMAIN_ACCENTS.cyan, DOMAIN_ACCENTS.blue, DOMAIN_ACCENTS.green][idx % 3];
              return (
                <Link
                  key={item.title}
                  to={item.path}
                  className={cn(
                    'group flex flex-col justify-between gap-4 rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1',
                    style.border,
                    style.hoverBorder,
                    style.hoverShadow,
                  )}
                >
                  <div className="space-y-1.5">
                    <p className={cn('font-mono text-xs font-semibold', style.textAccent)}>{item.category}</p>
                    <h3 className="type-h4 text-[#0F172A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#64748B]">{item.description}</p>
                  </div>
                  <span className={cn('inline-flex items-center gap-1.5 text-xs font-semibold', style.textAccent)}>
                    <span>View related track</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* SECTION 6 — LEARNING MODES */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Ways to Learn"
              title="Flexible Formats for Students, Families & Schools"
              description="Choose how your student or school engages with Swarnim Inotecs programs."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODE_CARDS.map((mode) => {
              const Icon = mode.icon;
              return (
                <StaggerItem key={mode.title}>
                  <Link
                    to={mode.path}
                    className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#F8FAFF]"
                  >
                    <div className="space-y-3.5">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3F7FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="type-h4 text-[#0B1F4B] group-hover:text-[#2563EB] transition-colors">
                        {mode.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#64748B]">{mode.description}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                      <span>Learn more</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </Container>
      </section>

      {/* SECTION 7 — FINAL CTA */}
      <ProgramCTA
        eyebrow="Get Started"
        headline="Ready to Start Building?"
        description="Book a free demo session to meet our mentors, explore sample student projects, and find the ideal program for Classes 6–12."
      />
    </PageLayout>
  );
}
