import type { HTMLAttributes, ReactNode } from 'react';

export type RetroCardVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'gold';

export interface RetroCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: RetroCardVariant;
  title?: string;
  badge?: ReactNode;
  rounded?: boolean;
  elevated?: boolean;
  as?: 'div' | 'article' | 'section';
}

const VARIANT_STYLES: Record<RetroCardVariant, string> = {
  default: 'border-[var(--cq-border)] bg-[var(--cq-surface)]',
  primary: 'border-[var(--cq-primary)] bg-[var(--cq-surface)]',
  success: 'border-[var(--cq-open-green)] bg-[var(--cq-surface)]',
  warning: 'border-[var(--cq-gold-xp)] bg-[var(--cq-surface)]',
  error: 'border-[var(--cq-closed-red)] bg-[var(--cq-surface)]',
  gold: 'border-[var(--cq-gold-xp)] bg-[var(--cq-gold-bg)]/35',
};

export default function RetroCard({
  variant = 'default',
  title,
  badge,
  rounded = false,
  elevated = true,
  as: Component = 'div',
  className = '',
  children,
  ...rest
}: RetroCardProps) {
  const classes = [
    'nes-container cq-nes-card min-w-0 max-w-full',
    rounded ? 'is-rounded' : '',
    title ? 'with-title' : '',
    elevated ? '' : '!shadow-none',
    VARIANT_STYLES[variant],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component className={classes} {...rest}>
      {title ? <p className="title">{title}</p> : null}
      {badge ? <div className="mb-2.5 flex flex-wrap items-center gap-2">{badge}</div> : null}
      {children}
    </Component>
  );
}
