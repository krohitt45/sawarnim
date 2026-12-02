import { ArrowRight, Eye, Lightbulb, Wrench, Sparkles } from 'lucide-react';
import { Container } from '../ui/Container';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { cn } from '../../lib/cn';

const PROGRESSION_STAGES = [
  {
    step: '01',
    label: 'USE',
    title: 'Using Technology',
    description: 'Students tap screens, play apps, and consume digital products as everyday users.',
    icon: Eye,
    highlight: false,
  },
  {
    step: '02',
    label: 'UNDERSTAND',
    title: 'Understanding Logic',
    description: 'Looking behind the glass to see how circuits, computing logic, and networks operate.',
    icon: Lightbulb,
    highlight: false,
  },
  {
    step: '03',
    label: 'EXPLORE',
    title: 'Exploring Concepts',
    description: 'Asking "what if" questions, wiring breadboards, and testing simple code scripts.',
    icon: Wrench,
    highlight: false,
  },
  {
    step: '04',
    label: 'CREATE',
    title: 'Creating Solutions',
    description: 'Building working robotics rovers, interactive websites, smart sensors, and AI prototypes.',
    icon: Sparkles,
    highlight: true,
  },
];

export function ProblemSection() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-20 sm:py-24 lg:py-28">
      <Container className="space-y-14">
        {/* Editorial Heading */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <Reveal>
            <p className="text-xs font-semibold tracking-wide text-[#2563EB] uppercase">
              The Fundamental Question
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Students Use Technology Every Day.{' '}
              <span className="text-[#2563EB]">But What If They Could Build It?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              Technology is becoming a part of every aspect of life. Students should have opportunities
              to understand how computers, software, robotics, electronics and intelligent systems work.
            </p>
          </Reveal>
        </div>

        {/* Powerful Visual Progression: USE -> UNDERSTAND -> EXPLORE -> CREATE */}
        <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROGRESSION_STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const isLast = index === PROGRESSION_STAGES.length - 1;

            return (
              <StaggerItem key={stage.label}>
                <div
                  className={cn(
                    'relative flex h-full flex-col justify-between rounded-3xl border p-6 transition-all duration-200 hover:-translate-y-1',
                    stage.highlight
                      ? 'border-[#2563EB] bg-[#0B1F4B] text-white shadow-[0_20px_45px_-20px_rgba(11,31,75,0.4)]'
                      : 'border-[#DCE8FF] bg-white text-[#0B1F4B] hover:border-[#2563EB] hover:shadow-md',
                  )}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={cn(
                          'inline-flex h-11 w-11 items-center justify-center rounded-2xl',
                          stage.highlight
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#EFF6FF] text-[#2563EB]',
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span
                        className={cn(
                          'font-mono text-xs font-bold tabular-nums',
                          stage.highlight ? 'text-[#93C5FD]' : 'text-[#64748B]',
                        )}
                      >
                        {stage.step}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <p
                        className={cn(
                          'font-mono text-xs font-bold tracking-wider',
                          stage.highlight ? 'text-[#60A5FA]' : 'text-[#2563EB]',
                        )}
                      >
                        {stage.label}
                      </p>
                      <h3 className="font-display text-xl font-bold tracking-tight">
                        {stage.title}
                      </h3>
                    </div>

                    <p
                      className={cn(
                        'text-sm leading-relaxed',
                        stage.highlight ? 'text-[#DBEAFE]/90' : 'text-[#64748B]',
                      )}
                    >
                      {stage.description}
                    </p>
                  </div>

                  {!isLast && (
                    <div className="mt-6 flex items-center justify-end text-[#93C5FD] hidden lg:flex">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
