import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Breadcrumbs } from '../components/navigation/Breadcrumbs';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MediaFrame } from '../components/ui/MediaFrame';
import { Reveal } from '../components/animations/Reveal';
import { StaggerContainer, StaggerItem } from '../components/animations/StaggerContainer';
import { DemoRequestForm } from '../components/students-parents/DemoRequestForm';
import { DEMO_BENEFITS } from '../data/studentsParents';

export function BookDemoPage() {
  return (
    <PageLayout
      title="Request a Free Technology Learning Demo | Swarnim Inotecs"
      description="Request a free introductory technology learning demo with Swarnim Inotecs to explore coding, robotics, electronics, IoT, AI awareness, and practical projects for Classes 6–12."
    >
      {/* Section 1 (Top): Direct Demo Request Form Workspace */}
      <section
        id="demo-form"
        className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#EFF6FF] via-[#F8FBFF] to-[#F8FBFF] py-8 sm:py-12 lg:py-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: 'radial-gradient(#BFDBFE 1.25px, transparent 1.25px)',
            backgroundSize: '28px 28px',
          }}
        />
        <Container className="relative space-y-6">
          <Breadcrumbs
            items={[{ label: 'Home', path: '/' }, { label: 'Book a Free Demo' }]}
          />

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Honest Expectations & Cross-Links */}
            <div className="space-y-6 lg:col-span-4">
              <Reveal>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 space-y-4 shadow-xs">
                  <p className="text-xs font-semibold text-[#2563EB]">How Scheduling Works</p>
                  <h1 className="font-display text-2xl font-bold text-[#0B1F4B]">
                    Request Preferences First, Confirm Availability Together
                  </h1>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    We collect your preferred day, time window, and program interest rather than
                    showing unverified calendar slots. A team member confirms exact availability
                    before any session is scheduled.
                  </p>
                  <div className="border-t border-[#E5E7EB] pt-4 space-y-2.5">
                    <Link
                      to="/enroll"
                      className="flex items-center justify-between text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                    >
                      <span>Ready for an Enrollment Inquiry?</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/programs"
                      className="flex items-center justify-between text-xs font-semibold text-[#0B1F4B] hover:text-[#2563EB]"
                    >
                      <span>Explore All Programs</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="rounded-3xl border border-[#DCE8FF] bg-white p-6 space-y-3 shadow-xs">
                  <div className="flex items-center gap-2 text-[#0B1F4B]">
                    <Building2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold">
                      Inquiring on Behalf of a School?
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    School management and coordinators should use our institutional partnership
                    form rather than the student demo form.
                  </p>
                  <Link
                    to="/schools/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
                  >
                    <span>School Partnership Inquiry</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Right Interactive Demo Request Form */}
            <div className="lg:col-span-8">
              <Reveal delay={0.04}>
                <DemoRequestForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 2: Demo Experience Overview */}
      <section className="border-b border-[#E5E7EB] bg-white py-14 sm:py-16">
        <Container className="space-y-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-4 lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB]">
                Swarnim Inotecs · Free Demo Experience
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-[#0B1F4B] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Experience the Learning Before You Begin.
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">
                Request a free demo to explore the Swarnim Inotecs learning approach, technology
                programs and practical project-based experience.
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[#DCE8FF] pt-4 text-xs font-medium text-[#64748B]">
                <span>Classes 6–12</span>
                <span aria-hidden="true">·</span>
                <span>No Prior Experience Needed</span>
                <span aria-hidden="true">·</span>
                <span>Availability Confirmed by Team</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#DCE8FF] bg-white p-3 shadow-[0_22px_50px_-34px_rgba(11,31,75,0.24)] sm:p-4">
                <MediaFrame
                  src="/src/assets/images/demo_experience_preview_1795891637983.jpg"
                  alt="Introductory technology demo desk arranged with a coding laptop, breadboard sensor circuit, compact wheeled robot prototype, and engineering notebook"
                  fallbackTitle="Swarnim Inotecs Demo Experience"
                  aspectClassName="aspect-[16/9]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Section 3: Demo Benefits */}
      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <Reveal>
            <SectionHeading
              eyebrow="What a Demo Helps Families Explore"
              title="A Relaxed Introduction for Both Students and Parents."
              description="Specific demo activities depend on the student’s class and areas of interest—here is what an introductory session is designed to help your family explore."
            />
          </Reveal>

          <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_BENEFITS.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <div className="flex h-full flex-col gap-2.5 rounded-2xl border border-[#DCE8FF] bg-[#F8FBFF] p-6">
                  <CheckCircle2 className="h-5 w-5 text-[#2563EB]" aria-hidden="true" />
                  <h3 className="font-display text-base font-bold text-[#0B1F4B]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569]">{benefit.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>
    </PageLayout>
  );
}
