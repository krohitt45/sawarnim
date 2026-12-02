import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Globe,
  Layers,
  Monitor,
  Network,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { STUDENT_TECH_CARDS, type StudentTechCardItem } from '../../data/studentsParents';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

function getTechIcon(icon: StudentTechCardItem['icon']) {
  switch (icon) {
    case 'monitor':
      return Monitor;
    case 'code':
      return Code2;
    case 'globe':
      return Globe;
    case 'network':
      return Network;
    case 'cpu':
      return Cpu;
    case 'bot':
      return Bot;
    case 'wifi':
      return Wifi;
    case 'sparkles':
      return Sparkles;
    case 'layers':
      return Layers;
    default:
      return Code2;
  }
}

export function StudentTechnologyCards() {
  return (
    <section className="border-y border-[#E5E7EB] bg-[#F8FBFF] py-16 sm:py-20 lg:py-24">
      <Container className="space-y-12">
        <Reveal>
          <SectionHeading
            eyebrow="What Can You Learn?"
            title="Nine Technology Worlds Ready to Explore."
            description="Start wherever your curiosity sparks—from coding games and building websites to wiring circuits, programming robots, and understanding AI."
            action={
              <Button to="/programs" variant="secondary" size="sm">
                <span>View All Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STUDENT_TECH_CARDS.map((item, index) => {
            const Icon = getTechIcon(item.icon);
            return (
              <StaggerItem key={item.id}>
                <Link
                  to={item.path}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-[#DCE8FF] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-[0_18px_36px_-24px_rgba(11,31,75,0.22)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-colors group-hover:bg-[#2563EB] group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#64748B] tabular-nums">
                        0{index + 1} · {item.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[#0B1F4B] transition-colors group-hover:text-[#2563EB]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#475569]">{item.summary}</p>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                      <span>Explore Track</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
