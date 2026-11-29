import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';

export function PrivacyPolicyPage() {
  return (
    <PageLayout
      title="Privacy Policy"
      description="Swarnim Inotecs privacy principles and data stewardship policy for students, parents, and partner schools."
    >
      <section className="border-b border-[#E5E7EB] bg-[#F3F7FF] py-12 sm:py-16">
        <Container size="narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Privacy Policy' }]} />
          <p className="type-label text-[#2563EB]">Legal & Trust</p>
          <h1 className="mt-3 type-h1 text-[#0B1F4B]">Privacy Policy</h1>
          <p className="mt-3 type-body-lg">
            Swarnim Inotecs is committed to protecting the privacy of students, families, and
            partner schools across all digital and studio learning experiences.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container size="narrow" className="space-y-8">
          <div className="space-y-3">
            <h2 className="type-h3 text-[#0B1F4B]">1. Student-First Privacy Commitment</h2>
            <p className="type-body">
              We design our educational services with strict student data safeguards. Information
              collected through demo bookings or institutional inquiries is used solely to deliver
              educational guidance and cohort communication.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="type-h3 text-[#0B1F4B]">2. Policy Publication Status</h2>
            <p className="type-body">
              The complete legal privacy policy covering online cohorts, enrollment records, and
              parental consent workflows will be published prior to public cohort enrollment launch.
            </p>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
