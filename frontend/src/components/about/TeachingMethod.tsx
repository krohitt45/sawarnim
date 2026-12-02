import { useState } from 'react';
import {
  Brain,
  Wrench,
  FolderGit2,
  Lightbulb,
  RefreshCw,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../lib/cn';

const TEACHING_PRINCIPLES = [
  {
    number: '01',
    title: 'Concept First',
    icon: Brain,
    headline: 'Understanding before syntax or assembly',
    description:
      'We never ask students to copy-paste code or wire circuits blindly. First, we unpack the fundamental principle so knowledge stays permanent.',
    bullets: ['Demystify core logic & physics', 'Clear mental models before building'],
  },
  {
    number: '02',
    title: 'Learn by Doing',
    icon: Wrench,
    headline: 'Active hands-on experimentation',
    description:
      'Lecturing is kept brief. Students immediately write lines of code, test sensors on real breadboards, and tune motor controllers with their own hands.',
    bullets: ['100% interactive builder sessions', 'Immediate tactile feedback loops'],
  },
  {
    number: '03',
    title: 'Build Real Projects',
    icon: FolderGit2,
    headline: 'Tangible functional applications',
    description:
      'Every milestone connects to a real deliverable — whether a rain-detection circuit, an obstacle-avoiding rover, or an automated mini smart-home.',
    bullets: ['Portfolio-worthy student creations', 'Real-world problem relevance'],
  },
  {
    number: '04',
    title: 'Think Creatively',
    icon: Lightbulb,
    headline: 'Curiosity and original variations',
    description:
      'Once base prototypes work, learners are challenged with open-ended "what if" prompts to add original features, extra sensors, and personalized logic.',
    bullets: ['Encourage questions & divergence', 'Personal ownership of outcomes'],
  },
  {
    number: '05',
    title: 'Improve Through Experimentation',
    icon: RefreshCw,
    headline: 'Iterative debugging & refinement',
    description:
      'Bugs and misaligned wires are embraced as prime learning moments. Mentors teach structured testing, hypothesis testing, and resilient refinement.',
    bullets: ['Embrace errors as clues', 'Master the engineering iteration cycle'],
  },
];

export function TeachingMethod() {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container className="space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Our Pedagogy"
            title="How We Teach."
            description="Five visually connected principles engineered to transform curiosity into genuine technical fluency and creator confidence."
          />
        </Reveal>

        {/* 5 Visually Connected Interactive Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {TEACHING_PRINCIPLES.map((principle, index) => {
            const Icon = principle.icon;
            const isSelected = activeIdx === index;

            return (
              <div
                key={principle.title}
                onMouseEnter={() => setActiveIdx(index)}
                className={cn(
                  'group relative flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 cursor-pointer',
                  isSelected
                    ? 'border-[#2563EB] bg-[#0B1F4B] text-white -translate-y-1 shadow-[0_20px_40px_-20px_rgba(11,31,75,0.35)]'
                    : 'border-[#DCE8FF] bg-[#F8FBFF] text-[#0B1F4B] hover:border-[#2563EB] hover:bg-white',
                )}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        'flex h-11 w-11 items-center justify-center rounded-2xl transition-colors',
                        isSelected
                          ? 'bg-[#2563EB] text-white'
                          : 'bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
                      )}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={cn(
                        'font-mono text-xs font-bold tabular-nums',
                        isSelected ? 'text-[#93C5FD]' : 'text-[#64748B]',
                      )}
                    >
                      {principle.number}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight">
                      {principle.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-1 text-xs font-semibold',
                        isSelected ? 'text-[#93C5FD]' : 'text-[#2563EB]',
                      )}
                    >
                      {principle.headline}
                    </p>
                  </div>

                  <p
                    className={cn(
                      'text-xs leading-relaxed border-t pt-3',
                      isSelected
                        ? 'border-white/10 text-[#DBEAFE]/80'
                        : 'border-[#E5E7EB] text-[#64748B]',
                    )}
                  >
                    {principle.description}
                  </p>
                </div>

                <ul
                  className={cn(
                    'mt-5 space-y-1.5 border-t pt-3 text-[11px] font-medium',
                    isSelected ? 'border-white/10 text-[#BFDBFE]' : 'border-[#E5E7EB] text-[#334155]',
                  )}
                >
                  {principle.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-1.5">
                      <CheckCircle2
                        className={cn(
                          'mt-0.5 h-3.5 w-3.5 shrink-0',
                          isSelected ? 'text-[#60A5FA]' : 'text-[#2563EB]',
                        )}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
