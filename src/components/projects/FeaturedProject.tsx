import { Link } from 'react-router-dom';
import { ArrowRight, Cpu, Droplets, Bell } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';
import { Reveal } from '../animations/Reveal';
import { FEATURED_PROJECT_SLUG, PROJECT_BY_SLUG } from '../../data/projectsShowcase';

export function FeaturedProject() {
  const project = PROJECT_BY_SLUG[FEATURED_PROJECT_SLUG];

  if (!project) return null;

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[#1E3A8A]/20 bg-[#0B1F4B] text-white shadow-[0_28px_60px_-34px_rgba(11,31,75,0.45)]">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left Asymmetric Editorial Visual */}
              <div className="relative p-4 sm:p-6 lg:col-span-7 lg:p-8">
                <Link to={project.route} className="group block h-full">
                  <div className="relative h-full overflow-hidden rounded-2xl border border-white/10">
                    <MediaFrame
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.name}
                      aspectClassName="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                      className="rounded-2xl border-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F4B]/80 via-[#0B1F4B]/15 to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-white/90">
                      <span className="font-semibold">Featured Student Prototype</span>
                      <span className="font-mono text-[#BFDBFE]">
                        Rain Sensor → Controller → Alert
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Right Editorial Story Column */}
              <div className="flex flex-col justify-between gap-7 p-6 sm:p-8 lg:col-span-5 lg:py-10 lg:pl-2 lg:pr-10">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold tracking-wide text-[#93C5FD]">
                      Featured Project · {project.categoryLabel}
                    </p>
                    <p className="text-sm font-medium text-white/75">{project.name}</p>
                    <h2
                      className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                      style={{ textWrap: 'balance' }}
                    >
                      When Rain Becomes a Signal.
                    </h2>
                  </div>

                  <p className="text-base leading-relaxed text-[#DBEAFE]/90">
                    Explore how sensors can detect rain and trigger an electronic response through a
                    simple automation system.
                  </p>

                  {/* Mini Signal Flow Steps */}
                  <div className="grid grid-cols-3 gap-2.5 border-y border-white/15 py-4 text-xs">
                    <div className="space-y-1">
                      <Droplets className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                      <p className="font-semibold text-white">01. Sense</p>
                      <p className="text-[#BFDBFE]/80">Water hits pad</p>
                    </div>
                    <div className="space-y-1">
                      <Cpu className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                      <p className="font-semibold text-white">02. Decide</p>
                      <p className="text-[#BFDBFE]/80">Controller reads</p>
                    </div>
                    <div className="space-y-1">
                      <Bell className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                      <p className="font-semibold text-white">03. Respond</p>
                      <p className="text-[#BFDBFE]/80">LED / alert on</p>
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata */}
                  <p className="text-xs font-medium text-[#BFDBFE]">
                    <span>{project.difficulty}</span>
                    <span aria-hidden="true" className="mx-2 text-white/30">
                      ·
                    </span>
                    <span>{project.technologies.join(' · ')}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    to={project.route}
                    size="md"
                    className="bg-white text-[#0B1F4B] hover:bg-[#EFF6FF]"
                  >
                    <span>Explore Project</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
