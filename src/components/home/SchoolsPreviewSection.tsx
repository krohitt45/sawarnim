import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { SCHOOL_PARTNERSHIP_POINTS } from '../../data/homepage';
import { WEBSITE_CONFIG } from '../../data/website';

export function SchoolsPreviewSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <MediaFrame
                src={WEBSITE_CONFIG.schoolsImage}
                alt={WEBSITE_CONFIG.schoolsImageAlt}
                fallbackTitle="Swarnim Inotecs Partner School STEM Studio"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                className="rounded-2xl"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-6 space-y-5">
              <p className="type-label text-[#2563EB]">For Schools &amp; Institutions</p>
              <h2 className="type-h2 text-[#0B1F4B]">
                Bring Coding, Robotics, and STEM Innovation Labs to Your Campus.
              </h2>
              <p className="type-body-lg">
                We partner with forward-looking schools to deliver structured, practical technology
                education for Classes 6–12—combining curriculum design, studio kits, and mentor-led
                workshops.
              </p>

              <ul className="space-y-3 pt-1">
                {SCHOOL_PARTNERSHIP_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#111827] sm:text-[0.95rem]">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button to="/schools" size="md">
                  <span>Explore School Partnerships</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/workshops" variant="secondary" size="md">
                  School Workshops
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
