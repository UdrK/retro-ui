import type { ReactNode } from 'react';

export type TuiBadgeVariant = 'default' | 'accent' | 'success' | 'danger';

export interface TuiBadgeProps {
  variant?: TuiBadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASS: Record<TuiBadgeVariant, string> = {
  default: '',
  accent: 'tui-badge--accent',
  success: 'tui-badge--success',
  danger: 'tui-badge--danger',
};

/**
 * Compact status badge for tags, counts, and health indicators.
 */
export function TuiBadge({
  variant = 'default',
  children,
  className = '',
}: TuiBadgeProps) {
  return (
    <span className={`tui-badge ${VARIANT_CLASS[variant]} ${className}`.trim()}>
      {children}
    </span>
  );
}
