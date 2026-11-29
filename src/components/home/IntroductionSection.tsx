import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { WEBSITE_CONFIG } from '../../data/website';

export function IntroductionSection() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="flex flex-col justify-center lg:col-span-6 space-y-5">
              <p className="type-label text-[#2563EB]">About Swarnim Inotecs</p>
              <h2 className="type-h2 text-[#0B1F4B]">
                Technology Is Changing the World. Students Should Learn to Build It.
              </h2>
              <p className="type-body-lg">
                Technology is becoming part of every industry. We believe students should not only
                use technology but also understand it, experiment with it and create solutions of
                their own.
              </p>
              <p className="type-body">
                Swarnim Inotecs is a modern technology education startup guiding learners in Classes
                6–12 through structured software engineering, hardware prototyping, robotics, and
                artificial intelligence in an active builder-first environment.
              </p>

              <div className="pt-2">
                <Button to="/about" variant="secondary" size="md">
                  <span>Discover Our Mission</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full flex-col gap-3">
                <MediaFrame
                  src={WEBSITE_CONFIG.heroImage}
                  alt={WEBSITE_CONFIG.heroImageAlt}
                  fallbackTitle="Swarnim Inotecs Technology Studio"
                  aspectClassName="aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
                  className="rounded-2xl"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[#64748B]">
                  <span className="font-semibold text-[#0B1F4B]">
                    Swarnim Inotecs Builder Studio
                  </span>
                  <span>Coding · Electronics · Robotics · AI Prototyping</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
