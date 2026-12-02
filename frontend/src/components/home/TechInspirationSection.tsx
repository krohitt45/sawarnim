import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';

const INSPIRATION_STEPS = [
  { word: 'Learn', detail: 'Grasp first principles across computing, code, and circuits.', accent: 'text-[#60A5FA] border-[#2563EB]/30 hover:border-[#60A5FA]/60' },
  { word: 'Experiment', detail: 'Test hypotheses, debug hardware, and iterate without fear.', accent: 'text-[#22D3EE] border-[#06B6D4]/30 hover:border-[#22D3EE]/60' },
  { word: 'Create', detail: 'Assemble working software tools, sensors, and robots.', accent: 'text-[#A78BFA] border-[#7C3AED]/30 hover:border-[#A78BFA]/60' },
  { word: 'Innovate', detail: 'Apply technology thoughtfully to real-world challenges.', accent: 'text-[#34D399] border-[#10B981]/30 hover:border-[#34D399]/60' },
];

export function TechInspirationSection() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-18 sm:py-22 lg:py-24 text-white">
      {/* Subtle Geometric Blueprint Line Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(96, 165, 250, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(124, 58, 237, 0.35) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#7C3AED]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#06B6D4]/20 blur-3xl"
      />

      <Container className="relative z-10">
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <p className="type-label text-[#22D3EE]">The Builder Mindset</p>
            <h2 className="type-h1 text-white">
              Learn. Experiment. Create. Innovate.
            </h2>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              Great engineers don&apos;t start in college—they start the moment a student wires their
              first sensor, writes their first working algorithm, and sees an idea respond in the
              real world.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INSPIRATION_STEPS.map((item, idx) => (
              <div
                key={item.word}
                className={`rounded-2xl border bg-white/[0.04] p-5 backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08] ${item.accent.split(' ').slice(1).join(' ')}`}
              >
                <p className={`font-mono text-xs font-semibold tabular-nums ${item.accent.split(' ')[0]}`}>
                  0{idx + 1}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{item.word}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <Button to="/workshops" variant="dark-primary" size="md">
              <span>Explore Hands-On Workshops</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
            </Button>
            <Button to="/projects" variant="dark-secondary" size="md">
              See Student Builds
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
