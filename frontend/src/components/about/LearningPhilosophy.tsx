import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const PHILOSOPHY_STEPS = [
  {
    number: '01',
    stage: 'UNDERSTAND',
    headline: 'Build a strong foundation.',
    summary:
      'Before jumping into complex builds, students understand the core concepts behind computational logic, circuit paths, and operating systems.',
    points: ['Core concepts clarified simply', 'Understand why systems behave as they do'],
  },
  {
    number: '02',
    stage: 'EXPLORE',
    headline: 'Discover technology through curiosity.',
    summary:
      'Guided investigation where learners ask questions, inspect working code, test breadboard components, and explore real technology tools.',
    points: ['Ask questions and test variables', 'Hands-on exploration with guided kits'],
  },
  {
    number: '03',
    stage: 'BUILD',
    headline: 'Turn concepts into practical projects.',
    summary:
      'Students actively assemble circuits, write Python programs, construct robotic chassis, and build functional digital and physical prototypes.',
    points: ['Tangible working projects', 'Connecting software logic to physical hardware'],
  },
  {
    number: '04',
    stage: 'IMPROVE',
    headline: 'Experiment, test and refine ideas.',
    summary:
      'Iterative engineering practice: testing outputs, debugging unexpected glitches, refining logic, and gaining authentic creator resilience.',
    points: ['Test, troubleshoot, and optimize', 'Iterate like real engineers'],
  },
];

export function LearningPhilosophy() {
  return (
    <section className="bg-white py-20 sm:py-24 lg:py-28">
      <Container className="space-y-14">
        <Reveal>
          <SectionHeading
            eyebrow="Our Learning Philosophy"
            title="A 4-Step Cycle for Lifelong Innovation."
            description="Practical technology mastery is never rote memorization. It is a purposeful cycle that moves from conceptual understanding to hands-on creation."
          />
        </Reveal>

        <div className="relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-1/2 -translate-y-8 hidden h-1 rounded-full bg-gradient-to-r from-[#2563EB]/20 via-[#2563EB] to-[#2563EB]/20 lg:block"
          />

          <StaggerContainer className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_STEPS.map((step, index) => {
              const isLast = index === PHILOSOPHY_STEPS.length - 1;

              return (
                <StaggerItem key={step.number}>
                  <div className="relative flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-[#F8FBFF] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:bg-white hover:shadow-lg">
                    <div className="space-y-4">
                      {/* Step Header */}
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1F4B] font-mono text-xs font-bold text-white shadow-xs">
                          {step.number}
                        </span>
                        {!isLast && (
                          <ArrowRight
                            className="hidden h-4 w-4 text-[#2563EB] lg:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      {/* Title & Stage */}
                      <div>
                        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                          {step.stage}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#0B1F4B]">
                          {step.headline}
                        </h3>
                      </div>

                      <p className="text-xs leading-relaxed text-[#64748B]">
                        {step.summary}
                      </p>

                      <ul className="space-y-2 border-t border-[#E5E7EB] pt-3 text-xs text-[#334155]">
                        {step.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-1.5 font-medium">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Container>
    </section>
  );
}
