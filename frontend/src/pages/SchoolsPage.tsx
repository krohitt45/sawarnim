import { PageLayout } from '../components/layout/PageLayout';
import { SchoolsHero } from '../components/schools/SchoolsHero';
import { SchoolIntro } from '../components/schools/SchoolIntro';
import { SchoolBenefits } from '../components/schools/SchoolBenefits';
import { SchoolTechnologyEcosystem } from '../components/schools/SchoolTechnologyEcosystem';
import { SchoolProjectGallery } from '../components/schools/SchoolProjectGallery';
import { LearningProcess } from '../components/schools/LearningProcess';
import { CollaborationCards } from '../components/schools/CollaborationCards';
import { ClassJourneyPreview } from '../components/schools/ClassJourneyPreview';
import { PartnershipWorkflow } from '../components/schools/PartnershipWorkflow';
import { SchoolFAQ } from '../components/schools/SchoolFAQ';
import { SchoolCTA } from '../components/schools/SchoolCTA';
import { SCHOOL_MAIN_FAQS } from '../data/schoolsPartnership';

export function SchoolsPage() {
  return (
    <PageLayout
      title="School Technology Education Partnership | Swarnim Inotecs"
      description="Explore how Swarnim Inotecs collaborates with schools and educational institutions to introduce practical coding, electronics, IoT, robotics, and AI learning for Classes 6–12."
    >
      <SchoolsHero
        breadcrumbs={[{ label: 'Home', path: '/' }, { label: 'Schools' }]}
        eyebrow="Swarnim Inotecs · Institutional Collaboration"
        headline="Bring the Future of Technology Education to Your School."
        subheading="Explore hands-on coding, electronics, IoT, robotics, artificial intelligence, and real-world project learning thoughtfully designed for students in Classes 6–12."
        primaryCtaLabel="Discuss a School Partnership"
        primaryCtaPath="/schools/contact"
        secondaryCtaLabel="Explore School Programs"
        secondaryCtaPath="/schools/technology-programs"
        metadata={[
          'Classes 6–12',
          'Practical STEM & Computing',
          'Consultative School Collaboration',
        ]}
        image="/src/assets/images/schools_partnership_hero_1795889821654.jpg"
        imageAlt="School students and mentor collaborating on robotics, microcontroller circuits, and Python coding in a sunlit classroom studio"
        imageCaptionTitle="Practical Technology Learning for Schools"
        imageCaptionDetail="Coding · Robotics · Electronics · IoT · AI"
      />

      <SchoolIntro />
      <SchoolBenefits />
      <SchoolTechnologyEcosystem />
      <SchoolProjectGallery />
      <LearningProcess />
      <CollaborationCards />
      <ClassJourneyPreview />
      <PartnershipWorkflow />
      <SchoolFAQ faqs={SCHOOL_MAIN_FAQS} />
      <SchoolCTA
        headline="Let's Build a More Practical Technology Learning Experience."
        description="Start an introductory conversation with Swarnim Inotecs to explore programs, workshops, or robotics and innovation activities suited to your institution."
        primaryLabel="Request a Discussion"
        primaryTo="/schools/contact"
        secondaryLabel="Explore Partnership Models"
        secondaryTo="/schools/partnership-model"
      />
    </PageLayout>
  );
}
