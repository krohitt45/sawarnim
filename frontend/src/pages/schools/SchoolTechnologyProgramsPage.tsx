import { PageLayout } from '../../components/layout/PageLayout';
import { SchoolsHero } from '../../components/schools/SchoolsHero';
import { ProgramCategorySection } from '../../components/schools/ProgramCategorySection';
import { ClassJourneyPreview } from '../../components/schools/ClassJourneyPreview';
import { SchoolCTA } from '../../components/schools/SchoolCTA';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { Reveal } from '../../components/animations/Reveal';
import { SCHOOL_TECHNOLOGY_PROGRAMS_LIST } from '../../data/schoolsPartnership';

export function SchoolTechnologyProgramsPage() {
  return (
    <PageLayout
      title="Technology Programs for Schools | Swarnim Inotecs"
      description="Explore nine connected technology program areas designed for schools across Classes 6–12: Computer Fundamentals, Coding, Web Development, Networking, Electronics, Robotics, IoT, AI, and Innovation Projects."
    >
      <SchoolsHero
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Schools', path: '/schools' },
          { label: 'Technology Programs' },
        ]}
        eyebrow="School Technology Curriculum Guide"
        headline="Technology Learning Designed for the Next Generation."
        subheading="A progressive ecosystem of nine practical technology domains—helping schools guide students from digital fundamentals to coding, circuits, robotics, IoT, and responsible AI."
        primaryCtaLabel="Discuss School Programs"
        primaryCtaPath="/schools/contact"
        secondaryCtaLabel="Explore Partnership Models"
        secondaryCtaPath="/schools/partnership-model"
        metadata={[
          '9 Core Technology Areas',
          'Beginner Friendly',
          'Progressive Across Classes 6–12',
        ]}
        image="/src/assets/images/about_future_ecosystem_1795889144063.jpg"
        imageAlt="Modern technology learning studio displaying coding workspaces, electronics prototyping kits, and student innovation modules"
        imageCaptionTitle="Swarnim Inotecs · Nine Technology Areas"
        imageCaptionDetail="Software · Hardware · Emerging Tech"
      />

      {/* 9 Dedicated School Technology Program Categories */}
      <section className="bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="Institutional Program Areas"
              title="Nine Practical Domains Schools Can Explore."
              description="Each area focuses on conceptual clarity, guided experimentation, and tangible student builds. Specific schedules, grade selections, and delivery formats are tailored during institutional consultation."
            />
          </Reveal>

          <div className="space-y-6">
            {SCHOOL_TECHNOLOGY_PROGRAMS_LIST.map((program) => (
              <ProgramCategorySection key={program.id} program={program} />
            ))}
          </div>
        </Container>
      </section>

      <ClassJourneyPreview
        eyebrow="Grade-Wise Progression"
        title="Learning Across Classes 6–12."
        description="Instead of isolating topics into disconnected modules, each academic year builds naturally on prior conceptual understanding—deepening from digital basics to applied engineering projects."
      />

      <SchoolCTA
        eyebrow="Swarnim Inotecs · School Programs"
        headline="Explore How These Programs Can Fit Your School."
        description="Share your preferred classes, technology focus areas, and academic vision to begin a tailored program discussion."
        primaryLabel="Discuss Technology Programs for Your School"
        primaryTo="/schools/contact"
        secondaryLabel="Explore All Student Programs"
        secondaryTo="/programs"
      />
    </PageLayout>
  );
}
