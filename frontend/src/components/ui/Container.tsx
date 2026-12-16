import type { ElementType, ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface ContainerProps {
  as?: ElementType;
  size?: 'default' | 'narrow' | 'wide';
  className?: string;
  children: ReactNode;
}

const SIZE_MAP = {
  narrow: 'max-w-5xl',
  default: 'max-w-[90rem]',
  wide: 'max-w-[96rem]',
};

export function Container({
  as: Component = 'div',
  size = 'default',
  className,
  children,
}: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full px-4 sm:px-5 lg:px-6', SIZE_MAP[size], className)}>
      {children}
    </Component>
  );
}
