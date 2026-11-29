import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Bot,
  Code2,
  Cpu,
  FolderOpen,
  Globe,
  HardDrive,
  Laptop,
  Monitor,
  Network,
  Rocket,
  Router,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wifi,
} from 'lucide-react';
import type { ProgramVisualVariant } from '../../types';
import { cn } from '../../lib/cn';
import { MediaFrame } from '../ui/MediaFrame';

interface TechnologyIllustrationProps {
  variant: ProgramVisualVariant;
}

function OverviewIllustration() {
  const prefersReducedMotion = useReducedMotion();
  const nodes = [
    { label: 'Coding', icon: Code2, pos: 'left-[8%] top-[14%]' },
    { label: 'Robotics', icon: Bot, pos: 'right-[8%] top-[14%]' },
    { label: 'AI', icon: Sparkles, pos: 'right-[6%] bottom-[22%]' },
    { label: 'Electronics', icon: Cpu, pos: 'left-[6%] bottom-[22%]' },
    { label: 'Web', icon: Globe, pos: 'left-[48%] top-[6%] -translate-x-1/2' },
    { label: 'Innovation', icon: Rocket, pos: 'left-[50%] bottom-[6%] -translate-x-1/2' },
  ];

  return (
    <div className="relative h-[340px] sm:h-[390px] w-full overflow-hidden rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.18)]">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <pattern id="prog-overview-dots" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="0.35" fill="#2563EB" fillOpacity="0.18" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#prog-overview-dots)" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="#2563EB" strokeOpacity="0.18" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
        <circle cx="50" cy="50" r="37" fill="none" stroke="#0B1F4B" strokeOpacity="0.1" strokeWidth="0.25" />
        <line x1="20" y1="22" x2="50" y2="50" stroke="#3B82F6" strokeOpacity="0.3" strokeWidth="0.35" />
        <line x1="80" y1="22" x2="50" y2="50" stroke="#3B82F6" strokeOpacity="0.3" strokeWidth="0.35" />
        <line x1="82" y1="74" x2="50" y2="50" stroke="#3B82F6" strokeOpacity="0.3" strokeWidth="0.35" />
        <line x1="18" y1="74" x2="50" y2="50" stroke="#3B82F6" strokeOpacity="0.3" strokeWidth="0.35" />
      </svg>

      {/* Center Student Builder Hub */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [-4, 4, -4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-[#2563EB]/25 bg-gradient-to-br from-[#0B1F4B] via-[#173B87] to-[#2563EB] text-white shadow-[0_18px_40px_-14px_rgba(37,99,235,0.5)]">
          <Laptop className="h-8 w-8 text-blue-100" aria-hidden="true" />
          <span className="mt-2 font-display text-[11px] font-bold tracking-wide text-white">
            8 Tracks
          </span>
          <span className="font-mono text-[9px] text-blue-200">Classes 6–12</span>
        </div>
      </motion.div>

      {/* Surrounding Domain Nodes */}
      {nodes.map((node, index) => {
        const Icon = node.icon;
        return (
          <motion.div
            key={node.label}
            animate={prefersReducedMotion ? undefined : { y: [-3, 3, -3] }}
            transition={{
              duration: 4 + index * 0.4,
              delay: index * 0.25,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={cn(
              'absolute z-10 flex items-center gap-2 rounded-xl border border-[#DCE8FF] bg-white/95 px-3 py-2 shadow-[0_10px_24px_-16px_rgba(11,31,75,0.22)]',
              node.pos,
            )}
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F3F7FF] text-[#2563EB]">
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-display text-xs font-bold text-[#0B1F4B] whitespace-nowrap">
              {node.label}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

function ComputerFundamentalsVisual() {
  const [selectedPart, setSelectedPart] = useState<'cpu' | 'os' | 'storage' | 'safety'>('cpu');
  const parts = {
    cpu: {
      label: 'CPU & Memory',
      title: 'Processing & RAM Pipeline',
      detail: 'Executes instructions rapidly and holds active workspace data.',
    },
    os: {
      label: 'Operating System',
      title: 'System Coordinator',
      detail: 'Bridges physical hardware with everyday student software tools.',
    },
    storage: {
      label: 'Files & Drives',
      title: 'Structured Data Storage',
      detail: 'Organizes documents, code projects, and backups cleanly.',
    },
    safety: {
      label: 'Digital Safety',
      title: 'Protected Computing Habits',
      detail: 'Password strength, privacy awareness, and safe browsing.',
    },
  };

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 sm:p-6 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.16)]">
      <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
          <div className="flex items-center gap-2">
            <Monitor className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
            <span className="font-display text-xs font-bold text-[#0B1F4B]">
              System Architecture Explorer
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#64748B]">Interactive Layers</span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {[
            { id: 'cpu' as const, label: 'CPU & Hardware', icon: Cpu },
            { id: 'os' as const, label: 'Operating System', icon: Laptop },
            { id: 'storage' as const, label: 'Files & Storage', icon: HardDrive },
            { id: 'safety' as const, label: 'Digital Safety', icon: ShieldCheck },
          ].map((item) => {
            const Icon = item.icon;
            const active = selectedPart === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedPart(item.id)}
                className={cn(
                  'flex items-center gap-2.5 rounded-xl border p-3 text-left transition-all duration-150 cursor-pointer',
                  active
                    ? 'border-[#2563EB] bg-[#F3F7FF] text-[#0B1F4B]'
                    : 'border-[#E5E7EB] bg-white text-[#475569] hover:border-[#2563EB]/40',
                )}
              >
                <span
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
                    active ? 'bg-[#2563EB] text-white' : 'bg-[#F3F7FF] text-[#2563EB]',
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-display text-xs font-bold leading-tight">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl bg-[#0B1F4B] p-4 text-white">
          <p className="font-mono text-[11px] text-[#60A5FA]">{parts[selectedPart].label}</p>
          <p className="mt-1 font-display text-sm font-bold">{parts[selectedPart].title}</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {parts[selectedPart].detail}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <FolderOpen className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
          <span>Hardware · OS · Files · Safety</span>
        </span>
        <span>Select any layer above</span>
      </div>
    </div>
  );
}

function CodingVisual() {
  const [stepIndex, setStepIndex] = useState(0);
  const codeLines = [
    { line: '01', code: 'score = 0', concept: 'Variables store changing program values' },
    { line: '02', code: 'def check_answer(ans, target):', concept: 'Functions group reusable logic cleanly' },
    { line: '03', code: '    if ans == target:', concept: 'Conditions evaluate decisions in real time' },
    { line: '04', code: '        return score + 10', concept: 'Return outputs pass computed results forward' },
    { line: '05', code: 'for round_num in range(1, 4):', concept: 'Loops repeat actions cleanly without duplication' },
  ];

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 sm:p-6 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.18)]">
      <div className="overflow-hidden rounded-2xl border border-[#1E3A7A] bg-[#0B1F4B] text-white">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <Code2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            <span className="font-mono text-xs text-slate-200">quiz_engine.py</span>
          </div>
          <span className="font-mono text-[11px] text-[#60A5FA]">Python 3</span>
        </div>

        <div className="divide-y divide-white/5 p-2 font-mono text-xs sm:text-[13px]">
          {codeLines.map((item, idx) => {
            const active = idx === stepIndex;
            return (
              <button
                key={item.line}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors cursor-pointer',
                  active ? 'bg-[#2563EB]/30 text-white' : 'text-slate-300 hover:bg-white/5',
                )}
              >
                <span className="w-5 shrink-0 text-[11px] text-slate-400 tabular-nums">
                  {item.line}
                </span>
                <code className="overflow-x-auto whitespace-pre">{item.code}</code>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-3.5 rounded-xl border border-[#DCE8FF] bg-white px-4 py-3">
        <p className="font-mono text-[11px] font-semibold text-[#2563EB]">
          Line {codeLines[stepIndex].line} · Concept Insight
        </p>
        <p className="mt-1 text-xs font-medium text-[#0B1F4B]">
          {codeLines[stepIndex].concept}
        </p>
      </div>
    </div>
  );
}

function WebDevelopmentVisual() {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 sm:p-6 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.16)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-[#64748B]">
          HTML · CSS · JavaScript Preview
        </span>
        <div className="inline-flex items-center gap-1 rounded-lg border border-[#DCE8FF] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewport('desktop')}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
              viewport === 'desktop'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#64748B] hover:text-[#0B1F4B]',
            )}
          >
            <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Desktop</span>
          </button>
          <button
            type="button"
            onClick={() => setViewport('mobile')}
            className={cn(
              'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
              viewport === 'mobile'
                ? 'bg-[#2563EB] text-white'
                : 'text-[#64748B] hover:text-[#0B1F4B]',
            )}
          >
            <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mobile</span>
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <div
          className={cn(
            'overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm transition-all duration-200',
            viewport === 'desktop' ? 'w-full' : 'w-[240px]',
          )}
        >
          <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8FAFF] px-3.5 py-2.5">
            <span className="font-mono text-[11px] text-[#64748B]">student-portfolio.html</span>
            <span className="font-mono text-[10px] font-semibold text-[#2563EB]">
              {viewport === 'desktop' ? '1280px' : '375px'}
            </span>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2.5">
              <div className="h-2.5 w-20 rounded bg-[#0B1F4B]" />
              <div className="flex gap-2">
                <div className="h-2 w-8 rounded bg-[#CBD5E1]" />
                <div className="h-2 w-8 rounded bg-[#2563EB]" />
              </div>
            </div>

            <div className="rounded-xl bg-[#F3F7FF] p-3.5 space-y-2">
              <div className="h-3 w-3/4 rounded bg-[#0B1F4B]" />
              <div className="h-2 w-full rounded bg-[#94A3B8]/50" />
              <div className="h-6 w-24 rounded-md bg-[#2563EB]" />
            </div>

            <div
              className={cn(
                'grid gap-2.5',
                viewport === 'desktop' ? 'grid-cols-3' : 'grid-cols-1',
              )}
            >
              {['HTML Structure', 'CSS Grid', 'JS Logic'].map((card) => (
                <div
                  key={card}
                  className="rounded-lg border border-[#E5E7EB] bg-white p-2.5 text-center"
                >
                  <p className="font-display text-[11px] font-bold text-[#0B1F4B]">{card}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NetworkingVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedNode, setSelectedNode] = useState<'device' | 'router' | 'server'>('router');

  const nodeDescriptions = {
    device: 'Student Laptop sends an HTTP request broken into small numbered data packets.',
    router: 'Wi-Fi Router reads destination IP addresses and forwards packets across the gateway.',
    server: 'Remote Web Server processes the request and returns the webpage securely over HTTPS.',
  };

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 sm:p-6 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.16)]">
      <div className="relative rounded-2xl border border-[#E5E7EB] bg-white p-5">
        <svg
          viewBox="0 0 300 90"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-9 h-16 w-[calc(100%-3rem)]"
        >
          <line x1="25" y1="45" x2="275" y2="45" stroke="#DBEAFE" strokeWidth="3" />
          {!prefersReducedMotion && (
            <line
              x1="25"
              y1="45"
              x2="275"
              y2="45"
              stroke="#2563EB"
              strokeWidth="3"
              strokeLinecap="round"
              className="swarnim-circuit-line"
            />
          )}
        </svg>

        <div className="relative z-10 grid grid-cols-3 gap-3 text-center">
          {[
            { id: 'device' as const, label: 'Client Device', sub: 'LAN Node', icon: Laptop },
            { id: 'router' as const, label: 'Router & DNS', sub: 'IP Routing', icon: Router },
            { id: 'server' as const, label: 'Web Server', sub: 'WAN Cloud', icon: Server },
          ].map((node) => {
            const Icon = node.icon;
            const active = selectedNode === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node.id)}
                className={cn(
                  'flex flex-col items-center rounded-2xl border p-3.5 transition-all cursor-pointer',
                  active
                    ? 'border-[#2563EB] bg-[#F3F7FF] shadow-sm'
                    : 'border-[#E5E7EB] bg-white hover:border-[#2563EB]/45',
                )}
              >
                <span
                  className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-xl transition-colors',
                    active ? 'bg-[#2563EB] text-white' : 'bg-[#F3F7FF] text-[#2563EB]',
                  )}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="mt-2.5 font-display text-xs font-bold text-[#0B1F4B]">
                  {node.label}
                </span>
                <span className="font-mono text-[10px] text-[#64748B]">{node.sub}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl bg-[#0B1F4B] p-4 text-white">
          <div className="flex items-center gap-2 text-[#60A5FA]">
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-wider">
              Packet Flow Insight
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
            {nodeDescriptions[selectedNode]}
          </p>
        </div>
      </div>
    </div>
  );
}

function ArtificialIntelligenceVisual() {
  const [activeFeature, setActiveFeature] = useState<'shape' | 'color' | 'pattern'>('shape');

  const featureNotes = {
    shape: 'Edge and contour features help vision models separate geometric objects cleanly.',
    color: 'Color channels supply useful signals—and teach students why lighting diversity matters.',
    pattern: 'Hidden layers combine simple visual cues into reliable category predictions.',
  };

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 sm:p-6 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.18)]">
      <div className="rounded-2xl border border-[#1E3A7A] bg-[#0B1F4B] p-5 text-white">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
          <span className="font-display text-xs font-bold text-white">
            Pattern Recognition Model View
          </span>
          <span className="font-mono text-[11px] text-[#60A5FA]">Input → Layers → Output</span>
        </div>

        <svg viewBox="0 0 320 150" className="my-3 h-36 w-full" aria-hidden="true">
          {/* Connections Input -> Hidden */}
          {[32, 75, 118].map((y1) =>
            [26, 58, 92, 124].map((y2) => (
              <line
                key={`i-${y1}-${y2}`}
                x1="50"
                y1={y1}
                x2="160"
                y2={y2}
                stroke="#3B82F6"
                strokeOpacity="0.38"
                strokeWidth="1.2"
              />
            )),
          )}
          {/* Connections Hidden -> Output */}
          {[26, 58, 92, 124].map((y1) =>
            [48, 102].map((y2) => (
              <line
                key={`h-${y1}-${y2}`}
                x1="160"
                y1={y1}
                x2="270"
                y2={y2}
                stroke="#60A5FA"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
            )),
          )}

          {/* Input Nodes */}
          {[32, 75, 118].map((y, idx) => (
            <circle
              key={`in-${y}`}
              cx="50"
              cy={y}
              r="9"
              fill={
                (activeFeature === 'shape' && idx === 0) ||
                (activeFeature === 'color' && idx === 1) ||
                (activeFeature === 'pattern' && idx === 2)
                  ? '#2563EB'
                  : '#173B87'
              }
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
          ))}

          {/* Hidden Layer Nodes */}
          {[26, 58, 92, 124].map((y) => (
            <circle
              key={`hid-${y}`}
              cx="160"
              cy={y}
              r="8"
              fill="#1E40AF"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
          ))}

          {/* Output Nodes */}
          {[48, 102].map((y, idx) => (
            <circle
              key={`out-${y}`}
              cx="270"
              cy={y}
              r="10"
              fill={idx === 0 ? '#2563EB' : '#173B87'}
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
          ))}
        </svg>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'shape', label: 'Shape Signal' },
              { id: 'color', label: 'Color Signal' },
              { id: 'pattern', label: 'Pattern Layer' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveFeature(item.id)}
              className={cn(
                'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                activeFeature === item.id
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-white/10 text-slate-200 hover:bg-white/15',
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-300">
          {featureNotes[activeFeature]}
        </p>
      </div>
    </div>
  );
}

export function TechnologyIllustration({ variant }: TechnologyIllustrationProps) {
  switch (variant) {
    case 'overview':
      return <OverviewIllustration />;
    case 'computer-fundamentals':
      return <ComputerFundamentalsVisual />;
    case 'coding':
      return <CodingVisual />;
    case 'web-development':
      return <WebDevelopmentVisual />;
    case 'networking':
      return <NetworkingVisual />;
    case 'electronics':
      return (
        <div className="space-y-3 rounded-3xl border border-[#DCE8FF] bg-white p-3.5 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.16)]">
          <MediaFrame
            src="/src/assets/images/program_electronics_iot_1795880512045.jpg"
            alt="Electronics & IoT microcontroller board, breadboard circuit, and environmental sensor module"
            fallbackTitle="Electronics & IoT Prototyping Bench"
            aspectClassName="aspect-[4/3]"
            priority
          />
          <div className="grid grid-cols-3 gap-2 px-1 text-center">
            {['5V Safe DC', 'Breadboard + PCB', 'Sensors + IoT'].map((item) => (
              <div key={item} className="rounded-lg bg-[#F3F7FF] py-2 font-mono text-[11px] font-medium text-[#0B1F4B]">
                {item}
              </div>
            ))}
          </div>
        </div>
      );
    case 'robotics':
      return (
        <div className="space-y-3 rounded-3xl border border-[#DCE8FF] bg-white p-3.5 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.16)]">
          <MediaFrame
            src="/src/assets/images/program_robotics_showcase_1795880513024.jpg"
            alt="Autonomous educational robotics rover prototype with ultrasonic sensors and brushed aluminum chassis"
            fallbackTitle="Swarnim Inotecs Autonomous Rover"
            aspectClassName="aspect-[4/3]"
            priority
          />
          <div className="grid grid-cols-3 gap-2 px-1 text-center">
            {['Ultrasonic Sense', 'Motor Control', 'Autonomous Logic'].map((item) => (
              <div key={item} className="rounded-lg bg-[#F3F7FF] py-2 font-mono text-[11px] font-medium text-[#0B1F4B]">
                {item}
              </div>
            ))}
          </div>
        </div>
      );
    case 'artificial-intelligence':
      return <ArtificialIntelligenceVisual />;
    case 'innovation-projects':
      return (
        <div className="space-y-3 rounded-3xl border border-[#DCE8FF] bg-white p-3.5 shadow-[0_22px_50px_-28px_rgba(11,31,75,0.16)]">
          <MediaFrame
            src="/src/assets/images/hero_stem_lab_1795880510765.jpg"
            alt="Students prototyping robotics, hardware circuits, and code inside the Swarnim Inotecs innovation lab"
            fallbackTitle="Swarnim Inotecs Prototype Workshop"
            aspectClassName="aspect-[16/10]"
            priority
          />
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F3F7FF] px-3.5 py-2.5 text-[11px] font-semibold text-[#0B1F4B]">
            <span>Discover → Design → Build → Test → Present</span>
            <span className="font-mono text-[#2563EB]">7-Step Cycle</span>
          </div>
        </div>
      );
  }
}
