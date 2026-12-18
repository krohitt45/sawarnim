import { BookOpen, Compass, Rocket, Wrench } from 'lucide-react';
import { Container } from '../ui/Container';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { VALUE_STRIP_ITEMS, type ValueStripItem } from '../../data/homepage';

interface DarkCardTheme {
  numberText: string;
  border: string;
  hoverBorder: string;
  hoverShadow: string;
  topBar: string;
  iconBox: string;
}

const DARK_VALUE_THEMES: DarkCardTheme[] = [
  {
    numberText: 'text-[#60A5FA]',
    border: 'border-blue-400/25',
    hoverBorder: 'hover:border-blue-400/65',
    hoverShadow: 'hover:shadow-[0_16px_38px_-12px_rgba(37,99,235,0.55)]',
    topBar: 'from-blue-500/80 via-cyan-400/80 to-transparent',
    iconBox: 'bg-blue-500/15 border-blue-400/35 text-[#60A5FA] group-hover:bg-blue-500/25',
  },
  {
    numberText: 'text-[#C084FC]',
    border: 'border-purple-400/25',
    hoverBorder: 'hover:border-purple-400/65',
    hoverShadow: 'hover:shadow-[0_16px_38px_-12px_rgba(168,85,247,0.55)]',
    topBar: 'from-purple-500/80 via-pink-400/80 to-transparent',
    iconBox: 'bg-purple-500/15 border-purple-400/35 text-[#C084FC] group-hover:bg-purple-500/25',
  },
  {
    numberText: 'text-[#22D3EE]',
    border: 'border-cyan-400/25',
    hoverBorder: 'hover:border-cyan-400/65',
    hoverShadow: 'hover:shadow-[0_16px_38px_-12px_rgba(6,182,212,0.55)]',
    topBar: 'from-cyan-400/80 via-blue-500/80 to-transparent',
    iconBox: 'bg-cyan-500/15 border-cyan-400/35 text-[#22D3EE] group-hover:bg-cyan-500/25',
  },
  {
    numberText: 'text-[#34D399]',
    border: 'border-emerald-400/25',
    hoverBorder: 'hover:border-emerald-400/65',
    hoverShadow: 'hover:shadow-[0_16px_38px_-12px_rgba(16,185,129,0.55)]',
    topBar: 'from-emerald-400/80 via-cyan-400/80 to-transparent',
    iconBox: 'bg-emerald-500/15 border-emerald-400/35 text-[#34D399] group-hover:bg-emerald-500/25',
  },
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
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 py-10 sm:py-12"
      style={{
        background:
          'radial-gradient(circle at 20% 50%, rgba(37,99,235,0.16), transparent 45%), radial-gradient(circle at 80% 50%, rgba(124,58,237,0.18), transparent 45%), linear-gradient(180deg, #090624 0%, #0D0829 65%, #150F3B 100%)',
      }}
    >
      {/* Subtle Futuristic Grid Matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167,139,250,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.25) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      <Container className="relative z-10">
        <StaggerContainer className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6">
          {VALUE_STRIP_ITEMS.map((item, idx) => {
            const theme = DARK_VALUE_THEMES[idx % DARK_VALUE_THEMES.length];
            return (
              <StaggerItem key={item.number}>
                <div
                  className={`group relative h-full overflow-hidden rounded-2xl border ${theme.border} bg-white/[0.045] p-5 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-white/[0.075] ${theme.hoverBorder} ${theme.hoverShadow}`}
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.topBar}`}
                    aria-hidden="true"
                  />
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <span className={`font-mono text-xs font-bold tabular-nums ${theme.numberText}`}>
                      {item.number}
                    </span>
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-250 ${theme.iconBox}`}
                    >
                      <ValueIcon icon={item.icon} />
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-sm font-bold tracking-tight text-white sm:text-[0.95rem]">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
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
