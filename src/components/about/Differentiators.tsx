import {
  Layers,
  Wrench,
  FolderGit2,
  GraduationCap,
  Sparkles,
  Search,
  Compass,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const HIGHLIGHT_POINTS = [
  {
    title: 'Multiple Technology Domains',
    icon: Layers,
    description:
      'We connect software engineering, circuits, web design, networking, robotics, IoT, and AI into one integrated builder ecosystem.',
  },
  {
    title: 'Practical Learning',
    icon: Wrench,
    description:
      'Lectures are replaced by active breadboards, microcontroller wiring, code editors, and hands-on assembly.',
  },
  {
    title: 'Real-World Projects',
    icon: FolderGit2,
    description:
      'Every concept culminates in an observable, tangible solution — such as an automated garden irrigator or robot car.',
  },
  {
    title: 'Age-Appropriate Exploration',
    icon: GraduationCap,
    description:
      'Thoughtfully tailored pathways from Class 6 through Class 12, balancing fundamental joy with deeper technical rigor.',
  },
  {
    title: 'Creativity at the Core',
    icon: Sparkles,
    description:
      'Students are encouraged to imagine original variations and unique project ideas rather than reproducing standard templates.',
  },
  {
    title: 'Problem Solving Habits',
    icon: Search,
    description:
      'Iterative debugging and sensor testing build critical analytical habits that benefit academic and everyday thinking.',
  },
  {
    title: 'Future Technology Awareness',
    icon: Compass,
    description:
      'Students understand emerging paradigms — such as artificial intelligence and connected hardware — responsibly and transparently.',
  },
];

export function Differentiators() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-20 sm:py-24 lg:py-28">
      <Container className="space-y-14">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB] uppercase">
              What Sets Our Approach Apart
            </p>
            <h2
              className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F4B] sm:text-5xl"
              style={{ textWrap: 'balance' }}
            >
              Technology Is More Than Coding.
            </h2>
            <p className="text-base leading-relaxed text-[#475569] sm:text-lg">
              Writing code is essential, but code comes alive when paired with physical circuits,
              mechanical motion, connected sensors, and imaginative design thinking.
            </p>
          </div>
        </Reveal>

        {/* 7 Clean Modern Cards Grid */}
        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHT_POINTS.map((item, idx) => {
            const Icon = item.icon;
            const isWide = idx === 0;

            return (
              <StaggerItem
                key={item.title}
                className={isWide ? 'sm:col-span-2 lg:col-span-3' : undefined}
              >
                <div
                  className={
                    isWide
                      ? 'flex flex-col justify-between gap-5 rounded-3xl bg-[#0B1F4B] p-8 text-white sm:flex-row sm:items-center sm:p-10 shadow-lg'
                      : 'flex h-full flex-col justify-between rounded-3xl border border-[#DCE8FF] bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-md'
                  }
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={
                          isWide
                            ? 'flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-xs'
                            : 'flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]'
                        }
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3
                        className={
                          isWide
                            ? 'font-display text-xl font-bold text-white sm:text-2xl'
                            : 'font-display text-lg font-bold text-[#0B1F4B]'
                        }
                      >
                        {item.title}
                      </h3>
                    </div>

                    <p
                      className={
                        isWide
                          ? 'max-w-2xl text-sm leading-relaxed text-[#DBEAFE]'
                          : 'text-xs leading-relaxed text-[#64748B]'
                      }
                    >
                      {item.description}
                    </p>
                  </div>

                  {isWide && (
                    <div className="border-t border-white/10 pt-4 sm:border-l sm:border-t-0 sm:pl-8 sm:pt-0 shrink-0">
                      <span className="font-mono text-xs font-semibold text-[#93C5FD]">
                        Complete Ecosystem Depth
                      </span>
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
