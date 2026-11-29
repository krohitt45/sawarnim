import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';

export function TermsAndConditionsPage() {
  return (
    <PageLayout
      title="Terms & Conditions"
      description="Terms and conditions governing use of the Swarnim Inotecs website and technology education programs."
    >
      <section className="border-b border-[#E5E7EB] bg-[#F3F7FF] py-12 sm:py-16">
        <Container size="narrow">
          <Breadcrumbs
            items={[{ label: 'Home', path: '/' }, { label: 'Terms & Conditions' }]}
          />
          <p className="type-label text-[#2563EB]">Legal & Trust</p>
          <h1 className="mt-3 type-h1 text-[#0B1F4B]">Terms &amp; Conditions</h1>
          <p className="mt-3 type-body-lg">
            Guidelines governing access to Swarnim Inotecs educational resources, demo sessions, and
            partner programs.
          </p>
        </Container>
      </section>

      <section className="py-14">
        <Container size="narrow" className="space-y-8">
          <div className="space-y-3">
            <h2 className="type-h3 text-[#0B1F4B]">1. Use of Educational Resources</h2>
            <p className="type-body">
              All program descriptions, project showcases, and brand assets on this website belong
              to Swarnim Inotecs and are provided to help students, parents, and educators evaluate our
              technology curriculum.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="type-h3 text-[#0B1F4B]">2. Full Terms Publication</h2>
            <p className="type-body">
              Comprehensive enrollment terms, attendance policies, and school partnership agreements
              will be published alongside full cohort registration.
            </p>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
