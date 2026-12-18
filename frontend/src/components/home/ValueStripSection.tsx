import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, Compass, Rocket, Wrench } from 'lucide-react';
import { Container } from '../ui/Container';
import { PREMIUM_EASE } from '../../lib/motionVariants';
import { VALUE_STRIP_ITEMS, type ValueStripItem } from '../../data/homepage';

interface DarkCardTheme {
  numberText: string;
  border: string;
  hoverBorder: string;
  hoverShadow: string;
  topBar: string;
  iconBox: string;
  glowBlob: string;
}

const DARK_VALUE_THEMES: DarkCardTheme[] = [
  {
    numberText: 'text-[#60A5FA]',
    border: 'border-blue-400/25',
    hoverBorder: 'hover:border-blue-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(37,99,235,0.6)]',
    topBar: 'from-blue-500/90 via-cyan-400/90 to-transparent',
    iconBox:
      'bg-blue-500/15 border-blue-400/35 text-[#60A5FA] group-hover:bg-blue-500/25 group-hover:border-blue-300/60',
    glowBlob: 'bg-blue-500/20',
  },
  {
    numberText: 'text-[#C084FC]',
    border: 'border-purple-400/25',
    hoverBorder: 'hover:border-purple-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(168,85,247,0.6)]',
    topBar: 'from-purple-500/90 via-pink-400/90 to-transparent',
    iconBox:
      'bg-purple-500/15 border-purple-400/35 text-[#C084FC] group-hover:bg-purple-500/25 group-hover:border-purple-300/60',
    glowBlob: 'bg-purple-500/20',
  },
  {
    numberText: 'text-[#22D3EE]',
    border: 'border-cyan-400/25',
    hoverBorder: 'hover:border-cyan-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(6,182,212,0.6)]',
    topBar: 'from-cyan-400/90 via-blue-500/90 to-transparent',
    iconBox:
      'bg-cyan-500/15 border-cyan-400/35 text-[#22D3EE] group-hover:bg-cyan-500/25 group-hover:border-cyan-300/60',
    glowBlob: 'bg-cyan-500/20',
  },
  {
    numberText: 'text-[#34D399]',
    border: 'border-emerald-400/25',
    hoverBorder: 'hover:border-emerald-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(16,185,129,0.6)]',
    topBar: 'from-emerald-400/90 via-cyan-400/90 to-transparent',
    iconBox:
      'bg-emerald-500/15 border-emerald-400/35 text-[#34D399] group-hover:bg-emerald-500/25 group-hover:border-emerald-300/60',
    glowBlob: 'bg-emerald-500/20',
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
  const prefersReducedMotion = useReducedMotion();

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
        <div
          className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4 lg:gap-6"
          style={{ perspective: 950 }}
        >
          {VALUE_STRIP_ITEMS.map((item, idx) => {
            const theme = DARK_VALUE_THEMES[idx % DARK_VALUE_THEMES.length];
            return (
              <motion.div
                key={item.number}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 36, rotateX: 16, scale: 0.92 }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.95,
                  delay: idx * 0.15,
                  ease: PREMIUM_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                className={`group relative h-full overflow-hidden rounded-2xl border ${theme.border} bg-white/[0.045] p-5 backdrop-blur-md transition-[border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.08] ${theme.hoverBorder} ${theme.hoverShadow}`}
              >
                {/* Hover Internal Spotlight Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full ${theme.glowBlob} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                />

                {/* Animated Top Neon Accent Line */}
                <div
                  className={`absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r ${theme.topBar} opacity-75 transition-all duration-300 group-hover:h-[3px] group-hover:opacity-100`}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex items-center justify-between gap-2 pt-0.5">
                  <span className={`font-mono text-xs font-bold tabular-nums ${theme.numberText}`}>
                    {item.number}
                  </span>
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-6 ${theme.iconBox}`}
                  >
                    <ValueIcon icon={item.icon} />
                  </span>
                </div>

                <h2 className="relative z-10 mt-4 font-display text-sm font-bold tracking-tight text-white sm:text-[0.95rem]">
                  {item.title}
                </h2>
                <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
