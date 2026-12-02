import { ArrowRight, Check, Cpu, Monitor } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

const FORMAT_OPTIONS = [
  {
    title: 'Online Learning',
    eyebrow: 'Live Interactive Cohorts',
    summary:
      'Follow the structured Classes 6–12 pathway from home with live mentor sessions, interactive coding labs, and weekly project feedback.',
    points: ['Live learning', 'Coding practice', 'Project guidance', 'Dedicated mentorship'],
    ctaLabel: 'Explore Online Learning',
    path: '/online-learning',
    icon: Monitor,
  },
  {
    title: 'Offline Learning',
    eyebrow: 'Hands-On Technology Labs',
    summary:
      'Build side-by-side with engineering mentors at dedicated studio workbenches and partner school labs equipped for circuits and robotics.',
    points: [
      'Technology labs',
      'Electronics workbenches',
      'Robotics prototyping',
      'Hands-on experimentation',
    ],
    ctaLabel: 'Explore Offline Learning',
    path: '/offline-learning',
    icon: Cpu,
  },
];

export function OnlineOfflinePreview() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#EFF6FF]/65 py-16 sm:py-20">
      <Container className="space-y-10">
        <Reveal>
          <SectionHeading
            eyebrow="Learning Formats"
            title="Online Cohorts & Offline Technology Labs."
            description="Every stage of the learning journey is designed to feel structured, practical, and mentor-supported across both digital and physical studios."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FORMAT_OPTIONS.map((option) => {
            const Icon = option.icon;
            return (
              <Reveal key={option.title}>
                <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-[#DCE8FF] bg-white p-7 sm:p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-semibold text-[#2563EB]">
                        {option.eyebrow}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="type-h3 text-[#0B1F4B]">{option.title}</h3>
                      <p className="type-body">{option.summary}</p>
                    </div>

                    <ul className="grid grid-cols-1 gap-2.5 border-t border-[#F1F5F9] pt-4 sm:grid-cols-2">
                      {option.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 text-sm font-medium text-[#111827]"
                        >
                          <Check className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <Button to={option.path} variant="secondary" size="sm">
                      <span>{option.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
