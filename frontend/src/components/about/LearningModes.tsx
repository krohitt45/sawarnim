import { ArrowRight, Check, Laptop, Wrench } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';

const ONLINE_FEATURES = [
  'Interactive live sessions with step-by-step mentor guidance',
  'Structured coding, Python, web development, and logic practice',
  'Guided project reviews, debugging support, and concept clarity',
  'Flexible participation from the comfort of a student’s home desk',
];

const OFFLINE_FEATURES = [
  'Hands-on hardware labs for circuits, sensors, and microcontrollers',
  'Physical electronics prototyping and robotics chassis assembly',
  'Collaborative peer building, testing, and live demonstrations',
  'Direct tactile experimentation with mentors right beside students',
];

export function LearningModes() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container className="space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Flexible Formats"
            title="Learning Doesn't Have One Location."
            description="Whether connecting online from home or experimenting in a hands-on hardware studio, every format keeps practical building at the center."
          />
        </Reveal>

        <div className="space-y-8">
          {/* Online Learning Composition */}
          <Reveal>
            <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
              <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#2563EB]">
                    <Laptop className="h-4 w-4" aria-hidden="true" />
                    <span>Online Learning · Live &amp; Interactive</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B1F4B] sm:text-3xl">
                    Guided Digital Creation From Anywhere.
                  </h3>
                  <p className="text-base leading-relaxed text-[#475569]">
                    Live interactive classes bring coding, web creation, digital electronics
                    concepts, and dedicated project support directly to students at home.
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {ONLINE_FEATURES.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Button to="/online-learning" variant="secondary" size="md">
                    <span>Explore Online Learning</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <MediaFrame
                  src="/src/assets/images/about_online_learning_1795889144540.jpg"
                  alt="Student focused on live online programming and electronics diagrams at a sunlit home study desk"
                  fallbackTitle="Online Learning Experience"
                  aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px]"
                  className="rounded-2xl"
                />
              </div>
            </div>
          </Reveal>

          {/* Offline Learning Composition (Distinct Deep Navy / Inverted Editorial Layout) */}
          <Reveal delay={0.08}>
            <div className="grid grid-cols-1 items-stretch gap-8 overflow-hidden rounded-3xl bg-[#0B1F4B] p-6 text-white sm:p-8 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-6 lg:order-1">
                <MediaFrame
                  src="/src/assets/images/hero_stem_lab_1795880510765.jpg"
                  alt="Hands-on offline robotics and electronics laboratory where students assemble prototypes together"
                  fallbackTitle="Offline Lab Experience"
                  aspectClassName="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[320px]"
                  className="rounded-2xl border-white/10"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:order-2">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#93C5FD]">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    <span>Offline Learning · Hands-On Labs</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    Tactile Engineering in Collaborative Labs.
                  </h3>
                  <p className="text-base leading-relaxed text-[#DBEAFE]/90">
                    In-person sessions give students direct access to electronics components,
                    robotics builds, and collaborative teamwork alongside mentors.
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {OFFLINE_FEATURES.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#EFF6FF]/90">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Button
                    to="/offline-learning"
                    size="md"
                    className="bg-white text-[#0B1F4B] hover:bg-[#EFF6FF]"
                  >
                    <span>Explore Offline Learning</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
