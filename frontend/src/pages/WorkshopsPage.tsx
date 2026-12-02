import { PageShell } from '../components/layout/PageShell';

export function WorkshopsPage() {
  return (
    <PageShell
      seoTitle="Workshops"
      seoDescription="Hands-on robotics, electronics, web development, and AI workshops hosted by Swarnim Inotecs for students and partner schools."
      breadcrumbs={[
        { label: 'Home', path: '/' },
        { label: 'Explore', path: '/programs' },
        { label: 'Workshops' },
      ]}
      category="Hands-On Intensives"
      metadata={['Bootcamps', 'School Sessions']}
      title="Workshops & Innovation Bootcamps"
      subtitle="Focused, high-energy build sessions where students design, assemble, and demo a working technology prototype from start to finish."
      overviewTitle="Workshop Formats"
      overviewCopy="Designed for weekends, school innovation days, and seasonal camps, Swarnim Inotecs workshops introduce students to robotics, microcontroller circuits, web creation, and applied AI in a structured, mentor-supported studio format."
      highlights={[
        'Weekend student maker workshops for Classes 6–12',
        'On-campus STEM and robotics bootcamps for partner schools',
        'Demo-day presentations helping students communicate engineering ideas',
      ]}
      icon="Wrench"
      primaryCtaLabel="Book Free Demo"
      primaryCtaPath="/enroll"
      secondaryCtaLabel="School Partnerships"
      secondaryCtaPath="/schools"
      relatedLinks={[
        {
          label: 'For Schools',
          description: 'Bring recurring STEM workshops and labs to your school.',
          path: '/schools',
        },
        {
          label: 'Robotics',
          description: 'Explore our flagship autonomous robotics track.',
          path: '/programs/robotics',
        },
        {
          label: 'Electronics & IoT',
          description: 'Build circuits and connected sensor prototypes.',
          path: '/programs/electronics',
        },
      ]}
    />
  );
}
