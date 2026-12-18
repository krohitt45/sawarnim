import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';
import { HOME_PROGRAM_CARDS } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';

interface DarkProgramTheme {
  border: string;
  hoverBorder: string;
  hoverShadow: string;
  topBar: string;
  iconBox: string;
  linkText: string;
  glowBlob: string;
}

const DARK_PROGRAM_THEMES: DarkProgramTheme[] = [
  {
    border: 'border-cyan-400/25',
    hoverBorder: 'hover:border-cyan-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(6,182,212,0.55)]',
    topBar: 'from-cyan-400/90 via-blue-500/90 to-transparent',
    iconBox: 'bg-cyan-500/15 border-cyan-400/35 text-[#22D3EE] group-hover:bg-cyan-500/25',
    linkText: 'text-[#22D3EE]',
    glowBlob: 'bg-cyan-500/20',
  },
  {
    border: 'border-blue-400/25',
    hoverBorder: 'hover:border-blue-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(37,99,235,0.55)]',
    topBar: 'from-blue-500/90 via-cyan-400/90 to-transparent',
    iconBox: 'bg-blue-500/15 border-blue-400/35 text-[#60A5FA] group-hover:bg-blue-500/25',
    linkText: 'text-[#60A5FA]',
    glowBlob: 'bg-blue-500/20',
  },
  {
    border: 'border-sky-400/25',
    hoverBorder: 'hover:border-sky-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(56,189,248,0.55)]',
    topBar: 'from-sky-400/90 via-indigo-400/90 to-transparent',
    iconBox: 'bg-sky-500/15 border-sky-400/35 text-[#38BDF8] group-hover:bg-sky-500/25',
    linkText: 'text-[#38BDF8]',
    glowBlob: 'bg-sky-500/20',
  },
  {
    border: 'border-emerald-400/25',
    hoverBorder: 'hover:border-emerald-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(16,185,129,0.55)]',
    topBar: 'from-emerald-400/90 via-cyan-400/90 to-transparent',
    iconBox:
      'bg-emerald-500/15 border-emerald-400/35 text-[#34D399] group-hover:bg-emerald-500/25',
    linkText: 'text-[#34D399]',
    glowBlob: 'bg-emerald-500/20',
  },
  {
    border: 'border-amber-400/25',
    hoverBorder: 'hover:border-amber-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(245,158,11,0.55)]',
    topBar: 'from-amber-400/90 via-orange-400/90 to-transparent',
    iconBox: 'bg-amber-500/15 border-amber-400/35 text-[#FBBF24] group-hover:bg-amber-500/25',
    linkText: 'text-[#FBBF24]',
    glowBlob: 'bg-amber-500/20',
  },
  {
    border: 'border-orange-400/25',
    hoverBorder: 'hover:border-orange-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(249,115,22,0.55)]',
    topBar: 'from-orange-500/90 via-pink-500/90 to-transparent',
    iconBox: 'bg-orange-500/15 border-orange-400/35 text-[#FB923C] group-hover:bg-orange-500/25',
    linkText: 'text-[#FB923C]',
    glowBlob: 'bg-orange-500/20',
  },
  {
    border: 'border-purple-400/25',
    hoverBorder: 'hover:border-purple-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(168,85,247,0.55)]',
    topBar: 'from-purple-500/90 via-pink-400/90 to-transparent',
    iconBox: 'bg-purple-500/15 border-purple-400/35 text-[#C084FC] group-hover:bg-purple-500/25',
    linkText: 'text-[#C084FC]',
    glowBlob: 'bg-purple-500/20',
  },
  {
    border: 'border-pink-400/25',
    hoverBorder: 'hover:border-pink-400/65',
    hoverShadow: 'hover:shadow-[0_18px_42px_-12px_rgba(236,72,153,0.55)]',
    topBar: 'from-pink-500/90 via-purple-400/90 to-transparent',
    iconBox: 'bg-pink-500/15 border-pink-400/35 text-[#F472B6] group-hover:bg-pink-500/25',
    linkText: 'text-[#F472B6]',
    glowBlob: 'bg-pink-500/20',
  },
];

export function ProgramsPreviewSection() {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10 py-16 text-white sm:py-20 lg:py-24"
      style={{
        background:
          'radial-gradient(circle at 20% 20%, rgba(37,99,235,0.18), transparent 45%), radial-gradient(circle at 80% 80%, rgba(124,58,237,0.2), transparent 45%), linear-gradient(180deg, #090624 0%, #0E092D 100%)',
      }}
    >
      {/* Subtle Futuristic Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(167,139,250,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(167,139,250,0.25) 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      <Container className="relative z-10">
        <Reveal direction="left">
          <SectionHeading
            tone="dark"
            eyebrow="Technology Programs"
            title="Explore the World of Technology."
            description="One learning journey. Multiple technologies. Endless possibilities."
          />
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_PROGRAM_CARDS.map((program, idx) => {
            const Icon = getProgramIcon(program.icon);
            const theme = DARK_PROGRAM_THEMES[idx % DARK_PROGRAM_THEMES.length];
            return (
              <StaggerItem key={program.id}>
                <Link
                  to={program.path}
                  className={`group relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-2xl border ${theme.border} bg-white/[0.045] p-6 backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-white/[0.08] ${theme.hoverBorder} ${theme.hoverShadow}`}
                >
                  {/* Hover Internal Spotlight */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full ${theme.glowBlob} opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* Top Neon Accent Line */}
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.topBar} opacity-75 transition-all duration-300 group-hover:h-[3px] group-hover:opacity-100`}
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-4 pt-0.5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-6 ${theme.iconBox}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <div className="space-y-2">
                      <h3 className="type-h4 text-white transition-colors">
                        {program.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#94A3B8]">
                        {program.description}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`relative z-10 inline-flex items-center gap-1.5 text-sm font-semibold ${theme.linkText}`}
                  >
                    <span>Explore Program</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <Reveal className="mt-10 flex justify-center">
          <Button
            to="/programs"
            variant="dark-primary"
            size="md"
            className="rounded-full shadow-[0_12px_32px_-8px_rgba(6,182,212,0.5)]"
          >
            <span>View All Programs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
