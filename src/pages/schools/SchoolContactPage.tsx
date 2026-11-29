import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';
import { Breadcrumbs } from '../../components/navigation/Breadcrumbs';
import { Container } from '../../components/ui/Container';
import { MediaFrame } from '../../components/ui/MediaFrame';
import { Reveal } from '../../components/animations/Reveal';
import { InstitutionalInquiryForm } from '../../components/schools/InstitutionalInquiryForm';

const NEXT_STEPS = [
  'We review the grade groups, technology themes, and campus context you share.',
  'An introductory discussion is arranged to understand your school’s goals and facilities.',
  'Relevant program areas, workshops, or project approaches are explored collaboratively.',
  'No commercial commitment is assumed until scope and terms are mutually agreed separately.',
];

const RELATED_SCHOOL_LINKS = [
  { label: 'School Partnership Overview', path: '/schools' },
  { label: 'Technology Programs for Schools', path: '/schools/technology-programs' },
  { label: 'Robotics & Innovation Lab Concept', path: '/schools/robotics-lab' },
  { label: 'Technology Workshops', path: '/schools/workshops' },
  { label: 'Partnership Models & Workflow', path: '/schools/partnership-model' },
];

export function SchoolContactPage() {
  return (
    <PageLayout
      title="School Partnership Inquiry | Swarnim Inotecs"
      description="Start a consultative conversation with Swarnim Inotecs regarding school technology programs, workshops, robotics and innovation lab concepts, or institutional collaboration."
    >
      {/* Hero Header */}
      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#EFF6FF] via-[#F8FBFF] to-white pb-12 pt-8 sm:pb-16 lg:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: 'radial-gradient(#BFDBFE 1.25px, transparent 1.25px)',
            backgroundSize: '28px 28px',
          }}
        />

        <Container className="relative space-y-6">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Schools', path: '/schools' },
              { label: 'Contact' },
            ]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              Swarnim Inotecs · School Partnership Inquiry
            </p>
            <h1
              className="font-display text-4xl font-bold tracking-tight text-[#0B1F4B] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Start a Conversation About Your School.
            </h1>
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              Tell us about your institution and the technology learning opportunities you want to
              explore.
            </p>
          </div>
        </Container>
      </section>

      {/* Two-Column Institutional Inquiry Workspace */}
      <section className="bg-[#F8FBFF] py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Info & Context Column */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-7 space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#2563EB]">For School Management</p>
                    <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
                      What Happens Next
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      Whether you are a principal, academic director, administrator, computer
                      science head, or STEM coordinator, sharing your context helps make our first
                      discussion practical and relevant.
                    </p>
                  </div>

                  <ul className="space-y-3 border-t border-[#E5E7EB] pt-5">
                    {NEXT_STEPS.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                        Honest Inquiry Delivery Status
                      </h3>
                      <p className="text-xs leading-relaxed text-[#475569]">
                        When a live backend endpoint is configured via{' '}
                        <code className="font-mono font-semibold text-[#0B1F4B]">
                          VITE_SCHOOL_INQUIRY_ENDPOINT
                        </code>
                        , your inquiry posts directly as structured JSON. Without a connected
                        endpoint, the form operates transparently in validation preview mode and
                        lets you copy a formatted inquiry summary for your records.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-4 space-y-3">
                  <MediaFrame
                    src="/src/assets/images/schools_workshop_session_1795889814927.jpg"
                    alt="Students collaborating during an exploratory school technology workshop session"
                    fallbackTitle="Swarnim Inotecs Institutional Collaboration"
                    aspectClassName="aspect-[16/10]"
                    className="rounded-2xl"
                  />
                  <div className="px-1 pb-1 space-y-2.5">
                    <p className="text-xs font-semibold text-[#0B1F4B]">
                      Explore Institutional Guides
                    </p>
                    <ul className="space-y-1.5">
                      {RELATED_SCHOOL_LINKS.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Institutional Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <InstitutionalInquiryForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
