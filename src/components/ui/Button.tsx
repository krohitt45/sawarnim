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
    'bg-[#2563EB] text-white border border-transparent hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:translate-y-0 shadow-[0_1px_2px_rgba(11,31,75,0.12)] hover:shadow-[0_6px_18px_-8px_rgba(37,99,235,0.55)]',
  secondary:
    'bg-white text-[#2563EB] border border-[#2563EB] hover:bg-[#F3F7FF] hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent text-[#0B1F4B] border border-transparent hover:bg-[#F3F7FF] hover:text-[#2563EB]',
  'dark-primary':
    'bg-[#2563EB] text-white border border-transparent hover:bg-[#3B82F6] hover:-translate-y-0.5 active:translate-y-0',
  'dark-secondary':
    'bg-transparent text-white border border-white/25 hover:bg-white/10 hover:border-white/40',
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
    'inline-flex items-center justify-center font-semibold whitespace-nowrap shrink-0 transition-all duration-150 ease-out cursor-pointer select-none',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0',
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
