import { useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { HERO_ECOSYSTEM_NODES, type HeroEcosystemNode } from '../../data/homepage';
import { getProgramIcon } from '../../lib/icons';
import { getHeroNodeAccent } from '../../lib/themeAccents';
import {
  PREMIUM_EASE,
  getHeroNodeEntryOffset,
  getHeroNodeFloatVector,
} from '../../lib/motionVariants';
import { cn } from '../../lib/cn';
import roboticHandImg from '../../assets/images/hero_robotic_hand.jpg';

const PANEL_POSITIONS: Record<string, { left: string; top: string; anchor: { x: number; y: number } }> = {
  coding: { left: '15%', top: '12%', anchor: { x: 18, y: 16 } },
  networking: { left: '52%', top: '8%', anchor: { x: 52, y: 12 } },
  ai: { left: '84%', top: '14%', anchor: { x: 80, y: 18 } },
  'web-development': { left: '13%', top: '44%', anchor: { x: 16, y: 44 } },
  robotics: { left: '85%', top: '45%', anchor: { x: 82, y: 45 } },
  electronics: { left: '17%', top: '74%', anchor: { x: 20, y: 72 } },
  iot: { left: '82%', top: '74%', anchor: { x: 78, y: 72 } },
};

export function HeroEcosystem() {
  const [activeNode, setActiveNode] = useState<HeroEcosystemNode | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 110, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 110, damping: 22 });

  const coreParallaxX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const coreParallaxY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const panelParallaxX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const panelParallaxY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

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

  return (
    <div className="relative w-full">
      {/* Desktop & Tablet: 1. Hand enters (HeroSection) -> 2. Universe Core pops from top -> 3. Lines & 7 STEM Cards pop in */}
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeaveStage}
        className="relative hidden sm:flex flex-col justify-between sm:h-[460px] lg:h-[500px]"
      >
        {/* Stage 2 (0.95s–1.65s): Luminous Universe / Atom Orbital Core Popping From Top Above Robotic Palm */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: coreParallaxX, y: coreParallaxY }}
          className="pointer-events-none absolute left-[52%] top-[39%] -translate-x-1/2 -translate-y-1/2 z-10"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: -55, scale: 0.2 }
            }
            animate={{ opacity: 1, y: 0, scale: [0.2, 1.1, 1] }}
            transition={{
              duration: 0.85,
              delay: 0.95,
              ease: PREMIUM_EASE,
            }}
            className="relative flex h-56 w-56 items-center justify-center"
          >
            {/* Outer Cosmic Ambient Aura */}
            <div
              aria-hidden="true"
              className="swarnim-orb-glow absolute inset-2 rounded-full bg-gradient-to-tr from-[#06B6D4]/40 via-[#3B82F6]/35 to-[#EC4899]/35 blur-2xl"
            />

            {/* Tilted 3D Orbital Atom Rings (Universe Icon) */}
            <svg viewBox="0 0 200 200" className="relative h-full w-full overflow-visible" aria-hidden="true">
              <defs>
                <radialGradient id="universe-core-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="35%" stopColor="#67E8F9" />
                  <stop offset="70%" stopColor="#3B82F6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="orbit-cyan-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#67E8F9" />
                  <stop offset="50%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="orbit-violet-grad" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#EC4899" />
                  <stop offset="50%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
              </defs>

              {/* Orbit Ring 1 (Tilted +32deg) */}
              <g transform="rotate(32 100 100)">
                <motion.ellipse
                  cx="100"
                  cy="100"
                  rx="86"
                  ry="32"
                  fill="none"
                  stroke="url(#orbit-cyan-grad)"
                  strokeWidth="2.4"
                  strokeOpacity="0.9"
                  animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, -60] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                  strokeDasharray="18 6 90 6"
                />
                {!prefersReducedMotion && (
                  <circle r="4" fill="#67E8F9">
                    <animateMotion
                      dur="4.5s"
                      repeatCount="indefinite"
                      path="M 14 100 A 86 32 0 1 0 186 100 A 86 32 0 1 0 14 100"
                    />
                  </circle>
                )}
              </g>

              {/* Orbit Ring 2 (Tilted -32deg) */}
              <g transform="rotate(-32 100 100)">
                <motion.ellipse
                  cx="100"
                  cy="100"
                  rx="86"
                  ry="32"
                  fill="none"
                  stroke="url(#orbit-violet-grad)"
                  strokeWidth="2.4"
                  strokeOpacity="0.88"
                  animate={prefersReducedMotion ? undefined : { strokeDashoffset: [0, 60] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                  strokeDasharray="24 8 85 8"
                />
                {!prefersReducedMotion && (
                  <circle r="3.8" fill="#F472B6">
                    <animateMotion
                      dur="5.2s"
                      repeatCount="indefinite"
                      path="M 186 100 A 86 32 0 1 1 14 100 A 86 32 0 1 1 186 100"
                    />
                  </circle>
                )}
              </g>

              {/* Subtle Vertical Ring */}
              <g transform="rotate(88 100 100)">
                <ellipse
                  cx="100"
                  cy="100"
                  rx="68"
                  ry="24"
                  fill="none"
                  stroke="#93C5FD"
                  strokeWidth="1.2"
                  strokeOpacity="0.4"
                  strokeDasharray="4 6"
                />
              </g>

              {/* Radiant Center Sphere */}
              <circle cx="100" cy="100" r="36" fill="url(#universe-core-grad)" />
              <motion.circle
                cx="100"
                cy="100"
                r="14"
                fill="#E0F2FE"
                animate={prefersReducedMotion ? undefined : { r: [13, 16, 13], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Stage 3a (1.45s–2.0s): Connection Lines Radiating From Universe Core */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full z-10"
        >
          {HERO_ECOSYSTEM_NODES.map((node, idx) => {
            const pos = PANEL_POSITIONS[node.id] ?? {
              left: `${node.desktopPos.x}%`,
              top: `${node.desktopPos.y}%`,
              anchor: node.desktopPos,
            };
            const isHighlighted = activeNode?.id === node.id;
            const nodeAccent = getHeroNodeAccent(node.id);
            const midX = (52 + pos.anchor.x) / 2;
            const pathD = `M 52 39 L ${midX} 39 L ${pos.anchor.x} ${pos.anchor.y}`;

            return (
              <g key={node.id}>
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={isHighlighted ? nodeAccent.hex : '#67E8F9'}
                  strokeOpacity={isHighlighted ? 0.92 : 0.34}
                  strokeWidth={isHighlighted ? '0.55' : '0.26'}
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 1.45 + idx * 0.08,
                    ease: PREMIUM_EASE,
                  }}
                />
                {!prefersReducedMotion && (
                  <circle
                    r={isHighlighted ? '0.95' : '0.6'}
                    fill={isHighlighted ? nodeAccent.hex : '#67E8F9'}
                    opacity={isHighlighted ? 0.95 : 0.75}
                  >
                    <animateMotion
                      dur={`${isHighlighted ? 1.6 : 3.2 + (idx % 3) * 0.5}s`}
                      begin={`${1.75 + idx * 0.2}s`}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* Stage 3b (1.65s–2.55s): 7 STEM Cards (Coding, Networking, AI, Web Dev, Robotics, Electronics, IoT) Pop & Glide In */}
        <motion.div
          style={prefersReducedMotion ? undefined : { x: panelParallaxX, y: panelParallaxY }}
          className="relative flex-1 w-full z-20"
        >
          {HERO_ECOSYSTEM_NODES.map((node, idx) => {
            const Icon = getProgramIcon(node.icon);
            const isHighlighted = activeNode?.id === node.id;
            const nodeAccent = getHeroNodeAccent(node.id);
            const entryOffset = getHeroNodeEntryOffset(node.id);
            const floatVec = getHeroNodeFloatVector(node.id);
            const pos = PANEL_POSITIONS[node.id] ?? {
              left: `${node.desktopPos.x}%`,
              top: `${node.desktopPos.y}%`,
              anchor: node.desktopPos,
            };
            const hideOnTablet = node.id === 'web-development' || node.id === 'networking';

            return (
              <motion.div
                key={node.id}
                style={{ left: pos.left, top: pos.top }}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        x: entryOffset.x,
                        y: entryOffset.y,
                        scale: 0.65,
                      }
                }
                animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                transition={{
                  duration: 0.75,
                  delay: 1.65 + idx * 0.12,
                  ease: PREMIUM_EASE,
                }}
                className={cn(
                  'absolute -translate-x-1/2 -translate-y-1/2',
                  hideOnTablet && 'hidden lg:block',
                )}
              >
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { x: floatVec.x, y: floatVec.y }
                  }
                  transition={{
                    duration: floatVec.duration,
                    delay: 2.6 + node.floatDelay,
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
                      'group flex items-center gap-2.5 rounded-2xl border bg-white/95 px-3 py-2 shadow-[0_14px_32px_-12px_rgba(9,25,77,0.5)] backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap',
                      nodeAccent.border,
                      nodeAccent.hoverBorder,
                      isHighlighted
                        ? '-translate-y-1.5 scale-[1.06] ring-2 ring-[#22D3EE]/50'
                        : 'hover:-translate-y-1.5 hover:scale-[1.05]',
                    )}
                  >
                    <motion.span
                      initial={prefersReducedMotion ? false : { scale: 0.6 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.45, delay: 1.75 + idx * 0.12, ease: PREMIUM_EASE }}
                      className={cn(
                        'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-all duration-250',
                        nodeAccent.iconBg,
                        nodeAccent.iconText,
                        nodeAccent.iconHoverBg,
                      )}
                      aria-hidden="true"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.span>
                    <div className="pr-0.5">
                      <span className="block font-display text-xs font-bold leading-tight text-[#0F172A]">
                        {node.label}
                      </span>
                      <span className={cn('block font-mono text-[9px] font-semibold', nodeAccent.textAccent)}>
                        {node.shortTag}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Mobile Robotic Hand + 4 Core STEM Cards (< 640px) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0.2, x: 40, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.15, ease: PREMIUM_EASE }}
        className="rounded-3xl border border-white/20 bg-[#0C2266]/80 p-3.5 shadow-[0_20px_44px_-20px_rgba(9,25,77,0.65)] backdrop-blur-md sm:hidden"
      >
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={roboticHandImg}
            alt="Futuristic robotic hand cradling glowing cyan and violet energy core"
            className="h-52 w-full object-cover object-right-bottom"
          />
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {HERO_ECOSYSTEM_NODES.filter((n) =>
            ['coding', 'ai', 'robotics', 'iot'].includes(n.id),
          ).map((node) => {
            const Icon = getProgramIcon(node.icon);
            const nodeAccent = getHeroNodeAccent(node.id);
            return (
              <Link
                key={node.id}
                to={node.path}
                className="flex min-h-[48px] items-center gap-2.5 rounded-xl border border-white/20 bg-white/95 px-3 py-2.5 transition-all duration-200"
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
