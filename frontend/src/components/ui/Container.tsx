import type { ElementType, ReactNode } from 'react';
import { cn } from '../../lib/cn';

interface ContainerProps {
  as?: ElementType;
  size?: 'default' | 'narrow' | 'wide';
  className?: string;
  children: ReactNode;
}

const SIZE_MAP = {
  narrow: 'max-w-4xl',
  default: 'max-w-[78rem]',
  wide: 'max-w-[84rem]',
};

export function Container({
  as: Component = 'div',
  size = 'default',
  className,
  children,
}: ContainerProps) {
  return (
    <Component className={cn('mx-auto w-full px-5 sm:px-6 lg:px-8', SIZE_MAP[size], className)}>
      {children}
    </Component>
  );
}
