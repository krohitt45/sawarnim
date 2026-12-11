import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_ECOSYSTEM_NODES, type HeroEcosystemNode } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';
import { getHeroNodeAccent } from '../../lib/themeAccents';
import {
  PREMIUM_EASE,
  getHeroNodeEntryOffset,
  getHeroNodeFloatVector,
} from '../../lib/motionVariants';
import { cn } from '../../lib/cn';
import logoImg from '../../assets/images/logo.png';

const AMBIENT_PARTICLES = [
  { id: 'p1', left: '24%', top: '31%', size: 5, delay: 0, duration: 5.2 },
  { id: 'p2', left: '72%', top: '28%', size: 4, delay: 0.9, duration: 6.1 },
  { id: 'p3', left: '66%', top: '64%', size: 5, delay: 1.4, duration: 5.6 },
  { id: 'p4', left: '34%', top: '65%', size: 4, delay: 0.5, duration: 6.4 },
  { id: 'p5', left: '54%', top: '26%', size: 3.5, delay: 1.8, duration: 4.9 },
  { id: 'p6', left: '43%', top: '76%', size: 4, delay: 1.1, duration: 5.8 },
];

export function HeroEcosystem() {
  const [activeNode, setActiveNode] = useState<HeroEcosystemNode | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const orbParallaxX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const orbParallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const nodesParallaxX = useTransform(smoothX, [-0.5, 0.5], [5, -5]);
  const nodesParallaxY = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeaveStage = () => {
    mouseX.set(0);
    mouseY.set(0);
    setActiveNode(null);
  };

  const displayedNode = activeNode ?? HERO_ECOSYSTEM_NODES[2]; // Robotics default spotlight
  const displayedAccent = getHeroNodeAccent(displayedNode.id);

  return (
    <div className="relative w-full">
      {/* Desktop & Tablet Interactive Constellation Stage — Enters from RIGHT (140px) */}
      <motion.div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeaveStage}
        initial={prefersReducedMotion ? false : { opacity: 0.2, x: 140, scale: 0.94 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.15, ease: PREMIUM_EASE }}
        className="relative hidden sm:flex flex-col justify-between overflow-hidden rounded-3xl border border-[#7C3AED]/20 bg-gradient-to-br from-[#EFF6FF] via-white/95 to-[#F3E8FF]/70 p-5 shadow-[0_28px_64px_-24px_rgba(37,99,235,0.28),0_12px_32px_-18px_rgba(124,58,237,0.22)] sm:h-[490px] lg:h-[510px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#7C3AED]/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 bottom-12 h-48 w-48 rounded-full bg-[#06B6D4]/15 blur-2xl"
        />
        {/* Architectural SVG Grid, Concentric Rings & Animated Circuit Lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <pattern id="hero-eco-grid" width="8" height="8" patternUnits="userSpaceOnUse">
              <path
                d="M 8 0 L 0 0 0 8"
                fill="none"
                stroke="#2563EB"
                strokeOpacity="0.06"
                strokeWidth="0.22"
              />
            </pattern>
            <radialGradient id="hero-orb-aura" cx="50%" cy="46%" r="36%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#60A5FA" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>

          <motion.rect
            width="100"
            height="100"
            fill="url(#hero-eco-grid)"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55, ease: PREMIUM_EASE }}
          />
          <rect width="100" height="100" fill="url(#hero-orb-aura)" />

          {/* Subtle Orbital Rings — Scale up from centre + slow rotation */}
          <motion.circle
            cx="50"
            cy="46"
            r="21"
            fill="none"
            stroke="#2563EB"
            strokeOpacity="0.18"
            strokeWidth="0.28"
            strokeDasharray="1.4 1.6"
            initial={prefersReducedMotion ? false : { scale: 0.55, opacity: 0 }}
            animate={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 1, opacity: 1, rotate: 360 }}
            transition={{
              scale: { duration: 1.0, delay: 0.65, ease: PREMIUM_EASE },
              opacity: { duration: 0.7, delay: 0.65 },
              rotate: { duration: 36, repeat: Infinity, ease: 'linear' },
            }}
            style={{ transformOrigin: '50px 46px' }}
          />
          <motion.circle
            cx="50"
            cy="46"
            r="35"
            fill="none"
            stroke="#7C3AED"
            strokeOpacity="0.12"
            strokeWidth="0.24"
            strokeDasharray="2 2.4"
            initial={prefersReducedMotion ? false : { scale: 0.55, opacity: 0 }}
            animate={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 1, opacity: 1, rotate: -360 }}
            transition={{
              scale: { duration: 1.05, delay: 0.75, ease: PREMIUM_EASE },
              opacity: { duration: 0.7, delay: 0.75 },
              rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
            }}
            style={{ transformOrigin: '50px 46px' }}
          />

          {/* Circuit Lines from Central Orb (50, 46) to Each Node */}
          {HERO_ECOSYSTEM_NODES.map((node, idx) => {
            const isHighlighted = activeNode?.id === node.id;
            const nodeAccent = getHeroNodeAccent(node.id);
            const midX = (50 + node.desktopPos.x) / 2;
            const pathD = `M 50 46 L ${midX} 46 L ${node.desktopPos.x} ${node.desktopPos.y}`;

            return (
              <g key={node.id}>
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={isHighlighted ? nodeAccent.hex : '#93C5FD'}
                  strokeOpacity={isHighlighted ? 0.78 : 0.36}
                  strokeWidth={isHighlighted ? '0.56' : '0.28'}
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.95,
                    delay: 1.55 + idx * 0.1,
                    ease: PREMIUM_EASE,
                  }}
                />
                {!prefersReducedMotion && (
                  <>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={nodeAccent.hex}
                      strokeOpacity={isHighlighted ? 0.95 : 0.45}
                      strokeWidth={isHighlighted ? '0.6' : '0.34'}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="swarnim-circuit-line"
                    />
                    <circle
                      r={isHighlighted ? '0.95' : '0.65'}
                      fill={nodeAccent.hex}
                      opacity={isHighlighted ? 0.95 : 0.7}
                    >
                      <animateMotion
                        dur={`${isHighlighted ? 1.8 : 3.2 + (idx % 3) * 0.5}s`}
                        begin={`${0.4 + idx * 0.22}s`}
                        repeatCount="indefinite"
                        path={pathD}
                      />
                    </circle>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* Subtle Ambient Floating Particles */}
        {!prefersReducedMotion &&
          AMBIENT_PARTICLES.map((particle) => (
            <motion.span
              key={particle.id}
              aria-hidden="true"
              style={{
                left: particle.left,
                top: particle.top,
                width: particle.size,
                height: particle.size,
              }}
              animate={{
                y: [-5, 5, -5],
                opacity: [0.25, 0.7, 0.25],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute rounded-full bg-[#3B82F6]"
            />
          ))}

        {/* Interactive Stage Field */}
        <div className="relative flex-1 w-full">
          {/* Central Glowing Technology Orb with Cursor Parallax */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: orbParallaxX, y: orbParallaxY }}
            className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                scale: { duration: 0.95, delay: 0.75, ease: PREMIUM_EASE },
                opacity: { duration: 0.7, delay: 0.75 },
              }}
              className="relative flex h-32 w-32 items-center justify-center"
            >
              <span
                aria-hidden="true"
                className="swarnim-orb-glow absolute inset-0 rounded-full blur-xl transition-colors duration-300"
                style={{
                  background: activeNode
                    ? `radial-gradient(circle, ${displayedAccent.hex}66, transparent 70%)`
                    : 'linear-gradient(to top right, rgba(37,99,235,0.35), rgba(124,58,237,0.35), rgba(6,182,212,0.30))',
                }}
              />
              <span
                aria-hidden="true"
                className="absolute inset-1 rounded-full bg-gradient-to-tr from-[#2563EB] via-[#7C3AED] to-[#06B6D4] opacity-80 animate-[spin_10s_linear_infinite]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-2 rounded-full bg-white/95 shadow-[0_14px_34px_-12px_rgba(37,99,235,0.45)]"
              />
              <div className="relative flex h-21 w-21 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] via-[#6D28D9] to-[#EC4899] text-white shadow-[0_12px_30px_-8px_rgba(124,58,237,0.55)]">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
                    stroke="#FFFFFF"
                    strokeWidth="1.75"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 3V12M12 12L20 7.5M12 12L4 7.5"
                    stroke="#93C5FD"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="12" r="2.3" fill="#FFFFFF" />
                </svg>
                <span className="mt-1 font-mono text-[9px] font-medium tracking-wider text-blue-100">
                  STEM CORE
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* 7 Interactive Floating Technology Nodes with Sequential Entrance + Parallax */}
          <motion.div
            style={prefersReducedMotion ? undefined : { x: nodesParallaxX, y: nodesParallaxY }}
            className="absolute inset-0"
          >
          {HERO_ECOSYSTEM_NODES.map((node, idx) => {
            const Icon = getProgramIcon(node.icon);
            const isHighlighted = activeNode?.id === node.id;
            const nodeAccent = getHeroNodeAccent(node.id);
            const entryOffset = getHeroNodeEntryOffset(node.id);
            const floatVec = getHeroNodeFloatVector(node.id);

            return (
              <motion.div
                key={node.id}
                style={{
                  left: `${node.desktopPos.x}%`,
                  top: `${node.desktopPos.y}%`,
                }}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: entryOffset.x, y: entryOffset.y, scale: 0.88 }
                }
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{
                  duration: 0.88,
                  delay: 1.15 + idx * 0.13,
                  ease: PREMIUM_EASE,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { x: floatVec.x, y: floatVec.y }
                  }
                  transition={{
                    duration: floatVec.duration,
                    delay: 2.3 + node.floatDelay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                <Link
                  to={node.path}
                  onMouseEnter={() => setActiveNode(node)}
                  onFocus={() => setActiveNode(node)}
                  onMouseLeave={() => setActiveNode(null)}
                  onBlur={() => setActiveNode(null)}
                  className={cn(
                    'group flex items-center gap-2.5 rounded-xl border px-3 py-2 transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap backdrop-blur-sm',
                    nodeAccent.cardBg,
                    nodeAccent.border,
                    nodeAccent.hoverBorder,
                    nodeAccent.hoverShadow,
                    isHighlighted
                      ? '-translate-y-1.5 scale-[1.03] shadow-lg'
                      : 'shadow-[0_10px_24px_-14px_rgba(15,23,42,0.2)] hover:-translate-y-1.5 hover:scale-[1.03]',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-250',
                      nodeAccent.iconBg,
                      nodeAccent.iconText,
                      nodeAccent.iconHoverBg,
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="pr-1">
                    <span className="block font-display text-xs font-bold leading-tight text-[#0F172A] transition-colors">
                      {node.label}
                    </span>
                    <span className={cn('block font-mono text-[10px] font-semibold', nodeAccent.textAccent)}>
                      {node.shortTag}
                    </span>
                  </span>
                </Link>
                </motion.div>
              </motion.div>
            );
          })}
          </motion.div>
        </div>

        {/* Interactive Node Detail Strip — Enters from bottom */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 2.15, ease: PREMIUM_EASE }}
          className="relative z-10 mt-2 flex items-center justify-between gap-4 rounded-2xl border border-[#7C3AED]/20 bg-gradient-to-r from-white/95 via-[#F5F9FF]/95 to-[#F8F5FF]/95 px-4 py-3 shadow-xs backdrop-blur-sm"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={displayedNode.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <p className="text-xs font-bold text-[#2563EB]">
                <span className={displayedAccent.textAccent}>
                  {displayedNode.label}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1]">
                  ·
                </span>
                <span className="font-medium text-[#64748B]">Swarnim Inotecs Track</span>
              </p>
              <p className="truncate text-xs text-[#334155] sm:text-[0.8125rem]">
                {displayedNode.summary}
              </p>
            </motion.div>
          </AnimatePresence>
          <Link
            to={displayedNode.path}
            className="group/exp inline-flex items-center gap-1 rounded-lg bg-[#2563EB]/10 px-2.5 py-1.5 text-xs font-semibold text-[#2563EB] transition-all duration-200 hover:bg-[#2563EB] hover:text-white whitespace-nowrap shrink-0"
          >
            <span>Explore</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/exp:translate-x-0.5" aria-hidden="true" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Mobile Clean Ecosystem Grid (< 640px) — Zero Overlap, Full Tap Targets */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.2, x: 40, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.15, ease: PREMIUM_EASE }}
        className="rounded-2xl border border-[#DCE8FF] bg-gradient-to-br from-[#F8FAFF] via-white to-[#EEF4FF] p-5 sm:hidden"
      >
        <div className="flex items-center gap-3.5 border-b border-[#DCE8FF] pb-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-1 border border-[#DCE8FF] shadow-sm overflow-hidden">
            <img src={logoImg} alt="Swarnim Inotecs" className="h-full w-full object-contain" />
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#0B1F4B]">
              Swarnim Inotecs Ecosystem
            </p>
            <p className="text-xs text-[#64748B]">Tap any technology domain to explore</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {HERO_ECOSYSTEM_NODES.map((node) => {
            const Icon = getProgramIcon(node.icon);
            const nodeAccent = getHeroNodeAccent(node.id);
            return (
              <Link
                key={node.id}
                to={node.path}
                className={cn(
                  'flex min-h-[48px] items-center gap-2.5 rounded-xl border bg-white px-3 py-2.5 transition-all duration-200',
                  nodeAccent.border,
                  nodeAccent.hoverBorder,
                )}
              >
                <span
                  className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg', nodeAccent.iconBg, nodeAccent.iconText)}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 truncate font-display text-xs font-bold text-[#0F172A]">
                  {node.label}
                </span>
              </Link>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
