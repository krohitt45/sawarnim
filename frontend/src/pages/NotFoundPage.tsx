import { ArrowLeft, Compass } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <PageLayout
      title="Page Not Found"
      description="The page you requested could not be found on Swarnim Inotecs."
    >
      <section className="py-24 sm:py-32">
        <Container size="narrow" className="text-center space-y-6">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCE8FF] bg-[#F3F7FF] text-[#2563EB]">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>

          <p className="font-mono text-sm font-semibold tracking-wider text-[#2563EB]">
            Error 404
          </p>

          <h1 className="type-h1 text-[#0B1F4B]">We couldn&apos;t find that page</h1>

          <p className="type-body-lg mx-auto max-w-lg">
            The link may have moved or the URL may contain a typo. Return to the homepage or explore
            our technology programs below.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Button to="/" size="md">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Button>
            <Button to="/programs" variant="secondary" size="md">
              Explore Programs
            </Button>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
