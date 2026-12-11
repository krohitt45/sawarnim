import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PREMIUM_EASE } from '../../lib/motionVariants';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  distance?: number;
  duration?: number;
  direction?: 'up' | 'left' | 'right' | 'none';
  scaleFrom?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  distance = 36,
  duration = 0.65,
  direction = 'up',
  scaleFrom,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const initialOffset =
    direction === 'up'
      ? { y: distance, x: 0 }
      : direction === 'left'
        ? { x: -distance, y: 0 }
        : direction === 'right'
          ? { x: distance, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...initialOffset,
        ...(scaleFrom !== undefined ? { scale: scaleFrom } : {}),
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        ...(scaleFrom !== undefined ? { scale: 1 } : {}),
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration, delay, ease: PREMIUM_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const RevealOnScroll = Reveal;
