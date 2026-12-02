import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'dark-primary' | 'dark-secondary';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type ButtonAsLinkProps = BaseButtonProps & {
  to: string;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    'relative overflow-hidden bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white border border-transparent hover:from-[#1D4ED8] hover:to-[#6D28D9] hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-[0.98] shadow-[0_6px_18px_-6px_rgba(37,99,235,0.42)] hover:shadow-[0_14px_28px_-8px_rgba(37,99,235,0.52),0_4px_14px_-4px_rgba(124,58,237,0.42)] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full',
  secondary:
    'bg-white text-[#2563EB] border border-[#2563EB]/40 hover:bg-[#F5F9FF] hover:border-[#2563EB] hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.98] shadow-[0_2px_8px_-4px_rgba(15,23,42,0.08)] hover:shadow-[0_10px_22px_-10px_rgba(37,99,235,0.28)]',
  ghost:
    'bg-transparent text-[#0F172A] border border-transparent hover:bg-[#F5F9FF] hover:text-[#2563EB]',
  'dark-primary':
    'relative overflow-hidden bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white border border-transparent hover:from-[#3B82F6] hover:to-[#22D3EE] hover:-translate-y-0.5 hover:scale-[1.03] active:translate-y-0 active:scale-[0.98] shadow-[0_8px_22px_-8px_rgba(6,182,212,0.45)] hover:shadow-[0_14px_30px_-8px_rgba(6,182,212,0.55)] before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full',
  'dark-secondary':
    'bg-white/5 text-white border border-white/25 hover:bg-white/15 hover:border-white/50 hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.98]',
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 py-2 text-sm rounded-lg gap-1.5',
  md: 'min-h-[44px] px-5 py-2.5 text-sm rounded-lg gap-2',
  lg: 'min-h-[50px] px-7 py-3 text-[0.95rem] rounded-xl gap-2',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    fullWidth = false,
    children,
    className,
  } = props;

  const sharedClass = cn(
    'group/btn inline-flex items-center justify-center font-semibold whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:scale-100',
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    fullWidth && 'w-full',
    className,
  );

  if ('to' in props && typeof props.to === 'string') {
    return (
      <Link
        to={props.to}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={sharedClass}
      >
        {children}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    isLoading: _l,
    fullWidth: _f,
    className: _c,
    children: _ch,
    disabled,
    type = 'button',
    ...rest
  } = props;

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={sharedClass}
      {...rest}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
