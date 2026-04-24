import { clsx } from 'clsx';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info' | 'long' | 'short';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge = ({ children, variant = 'default', size = 'md', className }: BadgeProps) => {
  const baseStyles = 'inline-flex items-center font-medium rounded-md';

  const variants = {
    default: 'bg-surface-tertiary text-text-secondary',
    success: 'bg-success-bg text-success-light',
    error: 'bg-error-bg text-error-light',
    warning: 'bg-warning-bg text-warning-light',
    info: 'bg-info-bg text-info-light',
    long: 'bg-success-bg text-success',
    short: 'bg-error-bg text-error',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span className={clsx(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
};
