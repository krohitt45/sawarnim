import { BookOpen, Compass, Rocket, Wrench } from 'lucide-react';
import { Container } from '../ui/Container';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { VALUE_STRIP_ITEMS, type ValueStripItem } from '../../data/homepage';

import { DOMAIN_ACCENTS } from '../../lib/themeAccents';

const VALUE_ACCENT_ORDER = [
  DOMAIN_ACCENTS.blue,
  DOMAIN_ACCENTS.violet,
  DOMAIN_ACCENTS.cyan,
  DOMAIN_ACCENTS.green,
];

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
      id="value-strip"
      aria-label="Core educational values"
      className="scroll-mt-20 border-y border-[#E2E8F0] bg-gradient-to-r from-[#F0FDFF] via-[#F5F9FF] to-[#F8F5FF] py-10 sm:py-12"
    >
      <Container>
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {VALUE_STRIP_ITEMS.map((item, idx) => {
            const style = VALUE_ACCENT_ORDER[idx % VALUE_ACCENT_ORDER.length];
            return (
              <StaggerItem key={item.number}>
                <div
                  className={`group relative h-full overflow-hidden rounded-2xl border ${style.border} ${style.cardBg} p-5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${style.hoverBorder} ${style.hoverShadow} ${style.hoverGradient}`}
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className={`font-mono text-xs font-bold tabular-nums ${style.textAccent}`}>
                      {item.number}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} transition-all duration-250 ${style.iconHoverBg}`}
                    >
                      <ValueIcon icon={item.icon} />
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-sm font-bold tracking-tight text-[#0F172A] sm:text-[0.95rem]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Container>
    </section>
  );
}
