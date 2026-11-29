import { PageShell } from '../components/layout/PageShell';

export function OnlineLearningPage() {
  return (
    <PageShell
      seoTitle="Online Learning"
      seoDescription="Live mentor-guided online cohorts at Swarnim Inotecs for coding, web development, networking, and artificial intelligence across Classes 6–12."
      breadcrumbs={[
        { label: 'Home', path: '/' },
        { label: 'Programs', path: '/programs' },
        { label: 'Online Learning' },
      ]}
      category="Learning Format"
      metadata={['Live Small-Group Cohorts', 'Classes 6–12']}
      title="Online Learning"
      subtitle="Interactive, mentor-led live cohorts that bring structured technology engineering directly to students anywhere."
      overviewTitle="Designed for Active Participation"
      overviewCopy="Swarnim Inotecs online sessions replace passive video lectures with live coding labs, collaborative debugging, circuit simulations, and structured weekly build reviews—keeping class sizes focused so every student receives direct feedback."
      highlights={[
        'Live instructor-led sessions with real-time screen sharing and code reviews',
        'Guided project milestones and structured weekly practice assignments',
        'Ideal for Coding, Web Development, Computer Fundamentals, Networking, and AI',
      ]}
      icon="Monitor"
      primaryCtaLabel="Book Free Demo"
      primaryCtaPath="/enroll"
      secondaryCtaLabel="Compare Offline Learning"
      secondaryCtaPath="/offline-learning"
      relatedLinks={[
        {
          label: 'Offline Learning',
          description: 'Explore our physical hardware and robotics studio environments.',
          path: '/offline-learning',
        },
        {
          label: 'Programming & Coding',
          description: 'Structured software engineering for Classes 6–12.',
          path: '/programs/coding',
        },
        {
          label: 'Web Development',
          description: 'Build and launch modern responsive web applications.',
          path: '/programs/web-development',
        },
      ]}
    />
  );
}
