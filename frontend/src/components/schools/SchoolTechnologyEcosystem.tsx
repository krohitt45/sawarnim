import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  Cpu,
  Globe,
  Lightbulb,
  Monitor,
  Network,
  Wifi,
} from 'lucide-react';
import { SCHOOL_ECOSYSTEM_ITEMS } from '../../data/schoolsPartnership';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { getProgramAccent } from '../../lib/themeAccents';

const ITEM_ICONS: Record<string, typeof Cpu> = {
  'computer-fundamentals': Monitor,
  'programming-coding': Code2,
  'web-development': Globe,
  networking: Network,
  electronics: Cpu,
  robotics: Bot,
  iot: Wifi,
  'artificial-intelligence': Brain,
  'innovation-projects': Lightbulb,
};

export function SchoolTechnologyEcosystem() {
  return (
    <section className="relative overflow-hidden bg-[#0F172A] py-16 text-white sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#7C3AED]/22 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-12 h-72 w-72 rounded-full bg-[#06B6D4]/18 blur-3xl"
      />
      <Container className="relative space-y-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wide text-[#22D3EE]">
                Our Technology Education Ecosystem
              </p>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Nine Connected Technology Areas Under One Roof.
              </h2>
              <p className="text-base leading-relaxed text-slate-300">
                Each learning area connects cleanly to our dedicated program tracks—allowing schools
                to explore balanced coverage across software, hardware, networking, and emerging
                technologies.
              </p>
            </div>

            <Button
              to="/schools/technology-programs"
              variant="dark-primary"
              size="md"
              className="self-start lg:self-auto"
            >
              <span>View School Programs Guide</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCHOOL_ECOSYSTEM_ITEMS.map((item, index) => {
            const Icon = ITEM_ICONS[item.id] ?? Cpu;
            const style = getProgramAccent(item.id);

            return (
              <Link
                key={item.id}
                to={item.programPath}
                className="group relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-white/30 hover:bg-white/[0.09] hover:shadow-[0_18px_36px_-18px_rgba(6,182,212,0.35)]"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.topBarGradient}`} aria-hidden="true" />
                <div className="space-y-3 pt-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText} transition-transform duration-250 group-hover:scale-110`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-300 tabular-nums">
                      0{index + 1} · {item.category}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{item.summary}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] group-hover:text-white">
                  <span>Explore Track</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
