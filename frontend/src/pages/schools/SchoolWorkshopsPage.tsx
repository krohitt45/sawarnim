import { Compass, Sparkles, Wrench } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';
import { SchoolsHero } from '../../components/schools/SchoolsHero';
import { WorkshopCard } from '../../components/schools/WorkshopCard';
import { SchoolCTA } from '../../components/schools/SchoolCTA';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../../components/animations/StaggerContainer';
import { SCHOOL_WORKSHOPS } from '../../data/schoolsPartnership';

const WORKSHOP_DESIGN_PILLARS = [
  {
    icon: Compass,
    title: 'Curiosity First, Jargon Second',
    description:
      'Sessions begin with relatable everyday questions—like how automatic lights know someone entered a room—before unpacking the underlying technology.',
  },
  {
    icon: Wrench,
    title: 'Active Mini-Builds & Live Testing',
    description:
      'Students spend meaningful time writing logic, wiring low-voltage circuits, or sketching solutions rather than sitting through passive slides.',
  },
  {
    icon: Sparkles,
    title: 'Flexible Format Discussed Per School',
    description:
      'Workshop scope, class grouping, and format are discussed collaboratively around your school calendar, lab access, and learning goals.',
  },
];

export function SchoolWorkshopsPage() {
  return (
    <PageLayout
      title="Technology Workshops for Schools | Swarnim Inotecs"
      description="Explore six interactive technology workshop themes for schools—Coding, Robotics, Electronics, IoT, AI Awareness, and Innovation Projects—designed for Classes 6–12."
    >
      <SchoolsHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Schools', path: '/schools' },
          { label: 'Workshops' },
        ]}
        eyebrow="Interactive School Workshops"
        headline="Make Technology an Experience, Not Just a Subject."
        subheading="Activity-led exploration sessions designed to spark lasting curiosity in coding, robotics, electronics, IoT, artificial intelligence, and creative problem solving."
        primaryCtaLabel="Discuss a School Workshop"
        primaryCtaPath="/schools/contact"
        secondaryCtaLabel="Explore School Programs"
        secondaryCtaPath="/schools/technology-programs"
        metadata={[
          '6 Workshop Themes',
          'Hands-On Exploration',
          'Tailored for Classes 6–12',
        ]}
        image="/src/assets/images/schools_workshop_session_1795889814927.jpg"
        imageAlt="School students participating in an interactive technology workshop testing circuits, code, and prototypes together"
        imageCaptionTitle="Activity-Led School Workshops"
        imageCaptionDetail="Coding · Robotics · Electronics · IoT · AI"
      />

      {/* 6 Workshop Themes Grid */}
      <section className="bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <SectionHeading
              eyebrow="Workshop Themes"
              title="Six Focused Exploration Tracks for Schools."
              description="Each theme introduces clear fundamentals paired with a practical student activity. Exact session duration, group size, and delivery logistics are discussed individually with each institution."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {SCHOOL_WORKSHOPS.map((workshop) => (
              <StaggerItem key={workshop.id}>
                <WorkshopCard workshop={workshop} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* Storytelling Philosophy Section */}
      <section className="border-t border-[#E5E7EB] bg-white py-16 sm:py-20 lg:py-24">
        <Container className="space-y-12">
          <Reveal>
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Workshop Design Philosophy
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#0B1F4B] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Designed Around Curiosity and Practical Exploration.
              </h2>
              <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
                A great workshop does more than fill an afternoon—it shifts how students view
                technology. When learners see their own code execute or watch a breadboard sensor
                respond to water droplets, abstract textbook ideas turn into genuine confidence.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WORKSHOP_DESIGN_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#2563EB] border border-[#DCE8FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0B1F4B]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#475569]">{pillar.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <SchoolCTA
        eyebrow="Swarnim Inotecs · School Workshops"
        headline="Plan an Exploratory Technology Workshop for Your Students."
        description="Share your preferred themes, student grade groups, and school objectives to explore suitable workshop options."
        primaryLabel="Discuss a Workshop for Your School"
        primaryTo="/schools/contact"
        secondaryLabel="Explore Partnership Models"
        secondaryTo="/schools/partnership-model"
      />
    </PageLayout>
  );
}
