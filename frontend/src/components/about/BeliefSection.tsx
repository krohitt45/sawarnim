import { Eye, Lightbulb, Wrench, Sparkles } from 'lucide-react';
import { Container } from '../ui/Container';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const BELIEF_PILLARS = [
  {
    number: '01',
    word: 'WATCH',
    lead: 'Beyond Passive Observation',
    description:
      'Technology is everywhere around us. But students shouldn’t just stand by as passive spectators of digital innovation.',
    icon: Eye,
  },
  {
    number: '02',
    word: 'UNDERSTAND',
    lead: 'Decipher the Underlying Architecture',
    description:
      'Grasp how computers think, how microchips process signals, and how algorithms turn structured logic into decisions.',
    icon: Lightbulb,
  },
  {
    number: '03',
    word: 'CREATE',
    lead: 'Construct Real Physical & Digital Systems',
    description:
      'Turn theoretical ideas into tactile reality with code editors, microcontrollers, sensor arrays, and robot frames.',
    icon: Wrench,
  },
  {
    number: '04',
    word: 'INNOVATE',
    lead: 'Engineer Meaningful Solutions',
    description:
      'Apply technology thoughtfully to solve authentic problems, iterate resiliently, and build what tomorrow needs.',
    icon: Sparkles,
  },
];

export function BeliefSection() {
  return (
    <section className="relative overflow-hidden bg-[#0B1F4B] py-20 text-white sm:py-24 lg:py-32">
      {/* Background Decorative Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#60A5FA 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Radiant Glow Orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-72 w-[600px] rounded-full bg-[#2563EB]/25 blur-3xl"
      />

      <Container className="relative space-y-16">
        {/* Visually Bold Headline */}
        <div className="mx-auto max-w-4xl text-center space-y-5">
          <Reveal>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
              Our Core Conviction
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <h2
              className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              We Don&apos;t Want Students to Just Watch the Future.{' '}
              <span className="bg-gradient-to-r from-[#60A5FA] to-[#93C5FD] bg-clip-text text-transparent">
                We Want Them to Build It.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#DBEAFE]/90 sm:text-lg">
              Curiosity is the beginning of innovation. With real engineering tools, student ideas
              transform into experiments, and experiments evolve into functional creations.
            </p>
          </Reveal>
        </div>

        {/* Scroll-Triggered Typography Cards with Highlight Words */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BELIEF_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.word}>
                <div className="group relative flex h-full flex-col justify-between rounded-3xl border border-[#1E3A8A] bg-[#122B63]/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#60A5FA] hover:bg-[#16367C]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/30 text-[#93C5FD] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#93C5FD] tabular-nums">
                        {pillar.number}
                      </span>
                    </div>

                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                        Step {pillar.number}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white group-hover:text-[#93C5FD] transition-colors">
                        {pillar.word}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#BFDBFE]">
                        {pillar.lead}
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed text-[#DBEAFE]/80 border-t border-white/10 pt-3">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
