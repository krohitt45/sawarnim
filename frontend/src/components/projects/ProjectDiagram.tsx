import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Code2,
  Cog,
  Cpu,
  Droplets,
  Flame,
  Gauge,
  Globe,
  Home,
  Play,
  Radar,
  Sliders,
  Sparkles,
  Sprout,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type {
  ProjectDiagramNode,
  ProjectDiagramNodeIcon,
} from '../../data/projectsShowcase';
import { cn } from '../../lib/cn';

interface ProjectDiagramProps {
  nodes: ProjectDiagramNode[];
  caption: string;
}

function renderNodeIcon(icon: ProjectDiagramNodeIcon) {
  switch (icon) {
    case 'droplets':
      return Droplets;
    case 'flame':
      return Flame;
    case 'cpu':
      return Cpu;
    case 'bell':
      return Bell;
    case 'cog':
      return Cog;
    case 'wheels':
      return Gauge;
    case 'sprout':
      return Sprout;
    case 'radar':
      return Radar;
    case 'home':
      return Home;
    case 'code':
      return Code2;
    case 'globe':
      return Globe;
    case 'sliders':
      return Sliders;
    case 'sparkles':
      return Sparkles;
    default:
      return Cpu;
  }
}

export function ProjectDiagram({ nodes, caption }: ProjectDiagramProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeNode = nodes[activeIndex] ?? nodes[0];

  const handleStepNext = () => {
    setActiveIndex((prev) => (prev + 1) % nodes.length);
  };

  return (
    <div className="rounded-3xl border border-[#DCE8FF] bg-[#0B1F4B] p-6 text-white sm:p-8">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-center">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#93C5FD]">
            Interactive System Diagram
          </p>
          <p className="text-sm font-medium text-white/90">{caption}</p>
        </div>

        <button
          type="button"
          onClick={handleStepNext}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6] cursor-pointer whitespace-nowrap shrink-0 sm:self-auto"
        >
          <Play className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Step Through Signal</span>
        </button>
      </div>

      {/* Connected Node Flow */}
      <div className="mt-7 grid grid-cols-1 items-center gap-3 md:grid-cols-12">
        {nodes.map((node, index) => {
          const Icon = renderNodeIcon(node.icon);
          const isActive = index === activeIndex;
          const isCompleted = index < activeIndex;
          const isLast = index === nodes.length - 1;

          // Distribute grid columns evenly across 3 or 4 nodes on desktop
          const colSpanClass =
            nodes.length === 3 ? 'md:col-span-4' : 'md:col-span-3';

          return (
            <div key={node.id} className={cn('relative flex items-center gap-2', colSpanClass)}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={isActive}
                className={cn(
                  'group relative flex w-full flex-col items-start gap-2.5 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer',
                  isActive
                    ? 'border-[#60A5FA] bg-[#163473] shadow-[0_0_0_1px_rgba(96,165,250,0.45)]'
                    : isCompleted
                      ? 'border-white/20 bg-white/10 hover:border-[#60A5FA]/60'
                      : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10',
                )}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      'flex h-10 w-10 items-center justify-center rounded-xl transition-colors',
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-white/10 text-[#93C5FD] group-hover:bg-[#2563EB]/40',
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#93C5FD] tabular-nums">
                    0{index + 1}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <p className="font-display text-sm font-bold text-white">{node.label}</p>
                  <p className="text-xs text-[#BFDBFE]/85">{node.sublabel}</p>
                </div>
              </button>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className="hidden shrink-0 items-center justify-center text-[#60A5FA] md:flex"
                >
                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : isActive
                          ? { x: [0, 3, 0], opacity: [0.6, 1, 0.6] }
                          : { x: 0, opacity: 0.45 }
                    }
                    transition={{
                      duration: 1.4,
                      repeat: isActive ? Infinity : 0,
                      ease: 'easeInOut',
                    }}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </motion.span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Active Node Explanation Drawer */}
      <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
          >
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold text-[#93C5FD] tabular-nums">
                Stage 0{activeIndex + 1} of 0{nodes.length} · {activeNode.label}
              </p>
              <p className="text-sm leading-relaxed text-white/90">{activeNode.signalNote}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
