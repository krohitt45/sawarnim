import { BookOpen, Compass, Rocket, Wrench } from 'lucide-react';
import { Container } from '../ui/Container';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { VALUE_STRIP_ITEMS, type ValueStripItem } from '../../data/homepage';

function ValueIcon({ icon }: { icon: ValueStripItem['icon'] }) {
  switch (icon) {
    case 'BookOpen':
      return <BookOpen className="h-4 w-4" aria-hidden="true" />;
    case 'Wrench':
      return <Wrench className="h-4 w-4" aria-hidden="true" />;
    case 'Compass':
      return <Compass className="h-4 w-4" aria-hidden="true" />;
    case 'Rocket':
      return <Rocket className="h-4 w-4" aria-hidden="true" />;
  }
}

export function ValueStripSection() {
  return (
    <section
      aria-label="Core educational values"
      className="border-y border-[#E5E7EB] bg-[#F3F7FF] py-10 sm:py-12"
    >
      <Container>
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {VALUE_STRIP_ITEMS.map((item) => (
            <StaggerItem key={item.number}>
              <div className="group h-full rounded-2xl border border-[#DCE8FF] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/40 hover:shadow-[0_12px_28px_-16px_rgba(11,31,75,0.16)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#2563EB]">
                    {item.number}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3F7FF] text-[#2563EB] transition-colors duration-150 group-hover:bg-[#2563EB] group-hover:text-white">
                    <ValueIcon icon={item.icon} />
                  </span>
                </div>
                <h2 className="mt-4 font-display text-sm font-bold tracking-tight text-[#0B1F4B] sm:text-[0.95rem]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#64748B] sm:text-sm">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
}
