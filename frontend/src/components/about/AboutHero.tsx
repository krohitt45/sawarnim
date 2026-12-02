import { ArrowRight, Code2, Cpu, Bot, Sparkles, Terminal, Globe } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

export function AboutHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-b from-[#F5F9FF] via-[#F8F5FF]/60 to-white pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-10 lg:pb-20">
      {/* Background Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(#BFDBFE 1.25px, transparent 1.25px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/4 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[600px] rounded-full bg-gradient-to-tr from-[#2563EB]/15 via-[#7C3AED]/15 to-[#06B6D4]/15 blur-3xl"
      />

      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Typographic Story Lead */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center space-y-5 sm:space-y-6 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-white/90 px-3.5 py-1.5 shadow-xs backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] animate-pulse" />
                <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                  Swarnim Inotecs · Our Belief
                </span>
              </div>

              <h1
                className="font-display text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Building Tomorrow&apos;s Innovators.{' '}
                <span className="text-gradient-primary swarnim-gradient-animate">
                  Starting Today.
                </span>
              </h1>
            </div>

            <p className="max-w-xl text-lg leading-relaxed text-[#334155] sm:text-xl sm:leading-relaxed">
              We believe every student has the curiosity to explore technology, the creativity to
              imagine possibilities, and the potential to build something extraordinary.
            </p>

            <div className="rounded-2xl border border-[#DCE8FF] bg-white/80 p-4 backdrop-blur-sm sm:p-5">
              <p className="text-sm font-medium leading-relaxed text-[#475569]">
                <strong className="font-semibold text-[#0B1F4B]">Swarnim Inotecs</strong> is focused
                on making technology education more practical, creative and meaningful for students.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button to="/programs" size="lg">
                <span>Explore Our Programs</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/learning-journey" variant="secondary" size="lg">
                <span>Discover Our Learning Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E5E7EB] pt-6 text-xs font-semibold text-[#64748B]">
              <span className="text-[#0B1F4B]">Classes 6–12</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>Coding &amp; Logic</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>Robotics &amp; Motion</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>Circuits &amp; IoT</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span>AI Prototyping</span>
            </div>
          </motion.div>

          {/* Right Column: Futuristic Abstract Technology Visual (Glowing Sphere + Orbit Nodes) */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <div className="relative aspect-square w-full max-w-[500px]">
              {/* Outer Orbit Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-dashed border-[#93C5FD]/60 animate-[spin_40s_linear_infinite]"
              />

              {/* Mid Concentric Pulse Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-16 rounded-full border border-[#60A5FA]/30"
              />

              {/* Central Glowing Blue-Violet Sphere */}
              <div className="absolute inset-28 flex items-center justify-center">
                <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-tr from-[#2563EB] via-[#7C3AED] to-[#06B6D4] p-1 shadow-[0_0_80px_-10px_rgba(124,58,237,0.5)]">
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-full bg-[#0F172A]/92 p-6 text-center text-white backdrop-blur-xs">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-md">
                      <Sparkles className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <p className="mt-3 font-display text-sm font-bold tracking-tight text-white">
                      Curiosity → Creation
                    </p>
                    <p className="mt-0.5 text-[11px] font-mono text-[#67E8F9]">
                      Practical Innovation
                    </p>
                  </div>
                </div>
              </div>

              {/* Orbital Connected Node 1: Code & Logic (Top Left - Blue) */}
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [-6, 6, -6] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-2 top-10 flex items-center gap-2.5 rounded-2xl border border-[#2563EB]/25 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_24px_-12px_rgba(37,99,235,0.22)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F5F9FF] text-[#2563EB]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-[#0F172A]">Coding &amp; Logic</p>
                  <p className="font-mono text-[10px] text-[#64748B]">Python · Web · Algorithms</p>
                </div>
              </motion.div>

              {/* Orbital Connected Node 2: Robotics & Motion (Top Right - Orange) */}
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [6, -6, 6] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                className="absolute right-2 top-16 flex items-center gap-2.5 rounded-2xl border border-[#F97316]/25 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_24px_-12px_rgba(249,115,22,0.22)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF7ED] text-[#EA580C]">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-[#0F172A]">Robotics</p>
                  <p className="font-mono text-[10px] text-[#64748B]">Motors · Sensors · Logic</p>
                </div>
              </motion.div>

              {/* Orbital Connected Node 3: Hardware Circuits & IoT (Bottom Left - Green) */}
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [5, -5, 5] }}
                transition={{ duration: 6.6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute bottom-12 left-4 flex items-center gap-2.5 rounded-2xl border border-[#10B981]/25 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_24px_-12px_rgba(16,185,129,0.22)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F0FDF4] text-[#059669]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-[#0F172A]">Hardware &amp; IoT</p>
                  <p className="font-mono text-[10px] text-[#64748B]">Circuits · Microcontrollers</p>
                </div>
              </motion.div>

              {/* Orbital Connected Node 4: AI & Machine Learning (Bottom Right - Violet) */}
              <motion.div
                animate={prefersReducedMotion ? {} : { y: [-5, 5, -5] }}
                transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
                className="absolute bottom-8 right-6 flex items-center gap-2.5 rounded-2xl border border-[#7C3AED]/25 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_24px_-12px_rgba(124,58,237,0.22)] backdrop-blur-sm"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#EC4899] text-white">
                  <Terminal className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-[#0F172A]">Digital Innovation</p>
                  <p className="font-mono text-[10px] text-[#7C3AED]">Artificial Intelligence</p>
                </div>
              </motion.div>

              {/* Connection vector lines overlay */}
              <svg
                aria-hidden="true"
                viewBox="0 0 500 500"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <line x1="130" y1="90" x2="200" y2="180" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="370" y1="120" x2="300" y2="190" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="150" y1="410" x2="210" y2="310" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="360" y1="420" x2="290" y2="310" stroke="#BFDBFE" strokeWidth="1.5" strokeDasharray="3 3" />
              </svg>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
