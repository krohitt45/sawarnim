import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import type { ProjectDetailData } from '../../data/projectsShowcase';
import { Breadcrumbs } from '../navigation/Breadcrumbs';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { MediaFrame } from '../ui/MediaFrame';

interface ProjectDetailHeroProps {
  project: ProjectDetailData;
}

export function ProjectDetailHero({ project }: ProjectDetailHeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-gradient-to-b from-[#EFF6FF] via-[#F8FBFF] to-white pb-16 pt-8 sm:pb-20 lg:pb-24 lg:pt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(#BFDBFE 1.25px, transparent 1.25px)',
          backgroundSize: '28px 28px',
        }}
      />

      <Container className="relative space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Projects', path: '/projects' },
              { label: project.name },
            ]}
          />

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Projects</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Hero */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center space-y-6 lg:col-span-6"
          >
            <div className="space-y-3">
              {/* Quiet Unboxed Metadata */}
              <p className="text-xs font-semibold text-[#2563EB]">
                <span>{project.categoryLabel}</span>
              </p>

              <p className="text-sm font-semibold text-[#475569]">{project.name}</p>

              <h1
                className="font-display text-4xl font-bold tracking-tight text-[#0B1F4B] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                {project.heroHeadline}
              </h1>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg">
              {project.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button to="/enroll" size="lg">
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/programs" variant="secondary" size="lg">
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            {/* Difficulty & Recommended Classes Summary Bar */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#DCE8FF] pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium text-[#64748B]">Difficulty Level</p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#0B1F4B]">
                  {project.difficulty}
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#64748B]">Recommended Classes</p>
                <p className="mt-0.5 font-display text-sm font-bold text-[#0B1F4B]">
                  {project.recommendedClasses}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Framed Project Visual */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-[#DCE8FF] bg-white p-3 shadow-[0_24px_55px_-30px_rgba(11,31,75,0.28)] sm:p-4">
              <MediaFrame
                src={project.image}
                alt={project.imageAlt}
                fallbackTitle={project.name}
                aspectClassName="aspect-[4/3]"
                priority
              />
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-3 pb-1 text-xs">
                <span className="font-semibold text-[#0B1F4B]">{project.name}</span>
                <span className="text-[#64748B]">{project.technologies.join(' · ')}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
