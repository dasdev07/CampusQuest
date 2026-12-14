import type { ButtonHTMLAttributes } from 'react';

export type RetroButtonVariant = 'default' | 'primary' | 'success' | 'warning' | 'error';
export type RetroButtonSize = 'sm' | 'md' | 'lg';

export interface RetroButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: RetroButtonVariant;
  size?: RetroButtonSize;
  fullWidth?: boolean;
}

const NES_VARIANT_CLASS: Record<RetroButtonVariant, string> = {
  default: '',
  primary: 'is-primary',
  success: 'is-success',
  warning: 'is-warning',
  error: 'is-error',
};

const SIZE_CLASS: Record<RetroButtonSize, string> = {
  sm: 'px-2.5 py-1.5 text-[10px] sm:text-[11px]',
  md: 'px-3.5 py-2 text-[11px] sm:text-xs',
  lg: 'px-4 py-2.5 text-xs sm:text-sm',
};

export default function RetroButton({
  variant = 'default',
  size = 'md',
  fullWidth = false,
  type = 'button',
  disabled,
  className = '',
  children,
  ...rest
}: RetroButtonProps) {
  const classes = [
    'nes-btn cq-nes-btn',
    NES_VARIANT_CLASS[variant],
    disabled ? 'is-disabled' : '',
    SIZE_CLASS[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {children}
    </button>
  );
}
