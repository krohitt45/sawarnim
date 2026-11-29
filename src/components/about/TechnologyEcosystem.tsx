import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  Brain,
  Code2,
  Cpu,
  Globe,
  Layers,
  Lightbulb,
  Monitor,
  Network,
  Radio,
  Wifi,
  Sparkles,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Reveal } from '../animations/Reveal';
import { cn } from '../../lib/cn';
import logoImg from '../../assets/images/logo.png';

const ECOSYSTEM_DOMAINS = [
  {
    id: 'coding',
    name: 'Coding',
    category: 'Software Engineering',
    summary: 'Python, computational thinking, and software problem-solving.',
    path: '/programs/coding',
    icon: Code2,
  },
  {
    id: 'computer-science',
    name: 'Computer Science',
    category: 'Digital Foundations',
    summary: 'Operating systems, computer architecture, and digital logic.',
    path: '/programs/computer-fundamentals',
    icon: Monitor,
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Interactive Web',
    summary: 'HTML, CSS, JavaScript, and modern responsive digital design.',
    path: '/programs/web-development',
    icon: Globe,
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'Connected Systems',
    summary: 'Protocols, routers, data exchange, and internet fundamentals.',
    path: '/programs/networking',
    icon: Network,
  },
  {
    id: 'electronics',
    name: 'Electronics',
    category: 'Hardware Circuits',
    summary: 'Breadboards, resistors, sensors, and circuit physics.',
    path: '/programs/electronics',
    icon: Cpu,
  },
  {
    id: 'robotics',
    name: 'Robotics',
    category: 'Autonomous Motion',
    summary: 'Motors, distance sensors, microcontrollers, and chassis assembly.',
    path: '/programs/robotics',
    icon: Bot,
  },
  {
    id: 'iot',
    name: 'IoT',
    category: 'Smart Sensing',
    summary: 'Connected environmental sensors, relays, and smart monitoring.',
    path: '/programs/electronics',
    icon: Wifi,
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    category: 'Intelligent Systems',
    summary: 'Pattern detection, data logic, machine learning concepts, and AI ethics.',
    path: '/programs/artificial-intelligence',
    icon: Brain,
  },
  {
    id: 'automation',
    name: 'Automation',
    category: 'Smart Control',
    summary: 'Automated triggers, feedback loops, and intelligent controllers.',
    path: '/programs/electronics',
    icon: Radio,
  },
  {
    id: 'innovation-projects',
    name: 'Innovation Projects',
    category: 'Capstone Engineering',
    summary: 'Synthesizing software and hardware into original student capstones.',
    path: '/programs/innovation-projects',
    icon: Lightbulb,
  },
];

export function TechnologyEcosystem() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#0B1F4B] py-20 text-white sm:py-24 lg:py-28">
      {/* Background SVG Grid Matrix */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-15"
        preserveAspectRatio="none"
      >
        <path d="M0 120 H420 L480 180 H1200" stroke="#60A5FA" strokeWidth="1" strokeDasharray="6 6" />
        <path d="M0 440 H340 L400 380 H820 L880 440 H1200" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="480" cy="180" r="4" fill="#93C5FD" />
        <circle cx="820" cy="380" r="4" fill="#93C5FD" />
      </svg>

      <Container className="relative space-y-14">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                Our Technology World
              </p>
              <h2
                className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                One Curiosity.{' '}
                <span className="bg-gradient-to-r from-[#60A5FA] to-[#93C5FD] bg-clip-text text-transparent">
                  Endless Possibilities.
                </span>
              </h2>
              <p className="text-base leading-relaxed text-[#DBEAFE]/90">
                In the Swarnim Inotecs ecosystem, technologies are never isolated. Software logic
                drives electronics, electronics power robotics, and AI connects them into smart
                everyday solutions.
              </p>
            </div>

            <Button
              to="/programs"
              size="md"
              className="self-start bg-white text-[#0B1F4B] hover:bg-[#EFF6FF] lg:self-auto shrink-0"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>

        {/* Central Identity Hub + Surrounding Connected Elements */}
        <div className="rounded-3xl border border-[#1E3A8A] bg-[#122B63]/40 p-6 sm:p-8 lg:p-10 backdrop-blur-sm space-y-10">
          {/* Central Swarnim Inotecs Identity Badge */}
          <div className="mx-auto flex max-w-md items-center justify-center gap-3.5 rounded-2xl border border-[#2563EB]/40 bg-[#0B1F4B] px-6 py-4 text-center shadow-[0_0_40px_-10px_rgba(37,99,235,0.4)]">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white p-1">
              <img src={logoImg} alt="Swarnim Inotecs" className="h-full w-full object-contain" />
            </div>
            <div className="text-left">
              <p className="font-display text-sm font-bold text-white">Swarnim Inotecs Ecosystem</p>
              <p className="text-xs text-[#93C5FD]">Core Innovation &amp; Practical Hub</p>
            </div>
          </div>

          {/* 10 Interconnected Technology Cards Grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {ECOSYSTEM_DOMAINS.map((domain) => {
              const Icon = domain.icon;
              const isHovered = hoveredId === domain.id;

              return (
                <Link
                  key={domain.id}
                  to={domain.path}
                  onMouseEnter={() => setHoveredId(domain.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={cn(
                    'group relative flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200',
                    isHovered
                      ? 'border-[#60A5FA] bg-[#1D4ED8]/40 -translate-y-1 shadow-[0_12px_24px_-10px_rgba(37,99,235,0.4)]'
                      : 'border-[#1E3A8A]/60 bg-[#0B1F4B]/80 hover:border-[#3B82F6]',
                  )}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB]/25 text-[#93C5FD] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#60A5FA] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#93C5FD]">
                        {domain.category}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-white group-hover:text-[#93C5FD] transition-colors">
                        {domain.name}
                      </h3>
                    </div>

                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {domain.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
