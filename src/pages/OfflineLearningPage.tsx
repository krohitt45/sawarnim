import { PageShell } from '../components/layout/PageShell';
import { WEBSITE_CONFIG } from '../data/website';

export function OfflineLearningPage() {
  return (
    <PageShell
      seoTitle="Offline Learning"
      seoDescription="Hands-on studio workbenches and school labs at Swarnim Inotecs for electronics, IoT, robotics, and collaborative engineering."
      breadcrumbs={[
        { label: 'Home', path: '/' },
        { label: 'Programs', path: '/programs' },
        { label: 'Offline Learning' },
      ]}
      category="Learning Format"
      metadata={['Hands-On Studios', 'Hardware & Robotics']}
      title="Offline Learning"
      subtitle="Dedicated physical engineering labs where students assemble circuits, wire sensors, test robots, and collaborate side-by-side with mentors."
      overviewTitle="Real Tools, Real Hardware, Real Mentorship"
      overviewCopy="Physical studio sessions give learners direct access to microcontrollers, robotics kits, diagnostic tools, and structured teamwork—ideal for building fluency across Electronics, IoT, Robotics, and campus STEM partnerships."
      highlights={[
        'Dedicated hardware workbenches stocked with electronics and robotics kits',
        'In-person mentor supervision for safe prototyping and troubleshooting',
        'Available at Swarnim Inotecs learning centers and partner school innovation labs',
      ]}
      image={WEBSITE_CONFIG.heroImage}
      imageAlt={WEBSITE_CONFIG.heroImageAlt}
      primaryCtaLabel="Book Free Demo"
      primaryCtaPath="/enroll"
      secondaryCtaLabel="Compare Online Learning"
      secondaryCtaPath="/online-learning"
      relatedLinks={[
        {
          label: 'Online Learning',
          description: 'Join live interactive cohorts from anywhere.',
          path: '/online-learning',
        },
        {
          label: 'Robotics Track',
          description: 'Design, build, and program autonomous robotic systems.',
          path: '/programs/robotics',
        },
        {
          label: 'For Schools',
          description: 'Establish a Swarnim Inotecs studio directly on your school campus.',
          path: '/schools',
        },
      ]}
    />
  );
}
