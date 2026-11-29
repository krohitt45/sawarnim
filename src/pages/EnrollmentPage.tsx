import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/animations/Reveal';
import { EnrollmentInquiryForm } from '../components/students-parents/EnrollmentInquiryForm';

const INQUIRY_STEPS = [
  'Share the student’s class, technology interests, and preferred learning mode.',
  'Our team uses your inquiry details to understand the right starting pathway.',
  'No payment, fee commitment, or guaranteed enrollment happens on this page.',
  'Want to experience the learning style first? You can request a Free Demo anytime.',
];

export function EnrollmentPage() {
  return (
    <PageLayout
      title="Technology Learning Inquiry | Swarnim Inotecs"
      description="Submit a student and parent enrollment inquiry for Swarnim Inotecs technology learning programs across coding, robotics, electronics, IoT, web development, and AI for Classes 6–12."
    >
      {/* Header Section */}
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
            items={[{ label: 'Home', path: '/' }, { label: 'Enrollment Inquiry' }]}
          />

          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
              Swarnim Inotecs · Student &amp; Parent Enrollment Inquiry
            </p>
            <h1
              className="font-display text-4xl font-bold tracking-tight text-[#0B1F4B] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Start Your Technology Learning Journey.
            </h1>
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              Tell us a little about the student and the technology programs they are interested in.
              Our team can use this information to understand your inquiry.
            </p>
          </div>
        </Container>
      </section>

      {/* Main Two-Column Enrollment Inquiry Workspace */}
      <section className="bg-[#F8FBFF] py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Guidance & Separation Column */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 sm:p-7 space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-[#2563EB]">How Inquiries Work</p>
                    <h2 className="font-display text-2xl font-bold text-[#0B1F4B]">
                      Clarity Before Commitment
                    </h2>
                    <p className="text-sm leading-relaxed text-[#475569]">
                      This form helps families share student grade level and learning curiosity so
                      relevant program details and options can be discussed clearly.
                    </p>
                  </div>

                  <ul className="space-y-3 border-t border-[#E5E7EB] pt-5">
                    {INQUIRY_STEPS.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-[#E5E7EB] pt-4 flex flex-wrap gap-4">
                    <Link
                      to="/book-demo"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Prefer to Request a Free Demo First?</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* Visual Card */}
              <Reveal delay={0.05}>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-4 space-y-3">
                  <MediaFrame
                    src="/src/assets/images/parent_hero_guidance_1795891639228.jpg"
                    alt="Parent and student exploring coding and electronics together"
                    fallbackTitle="Swarnim Inotecs Family Guidance"
                    aspectClassName="aspect-[16/10]"
                    className="rounded-2xl"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs">
                    <span className="font-semibold text-[#0B1F4B]">Classes 6–12 Pathways</span>
                    <Link
                      to="/learning-journey"
                      className="font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      View Learning Journey
                    </Link>
                  </div>
                </div>
              </Reveal>

              {/* Clear Separation for Schools */}
              <Reveal delay={0.08}>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-[#0B1F4B]">
                    <Building2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold">
                      Representing a School or Institution?
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    Institutional partnerships, campus workshops, and Robotics &amp; Innovation Lab
                    discussions are handled through our dedicated School Partnership Inquiry page.
                  </p>
                  <Link
                    to="/schools/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>Go to School Partnership Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Enrollment Inquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.06}>
                <EnrollmentInquiryForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
