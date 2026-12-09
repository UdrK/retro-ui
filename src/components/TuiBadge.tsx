import type { ReactNode } from 'react';

export type TuiBadgeVariant =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'hazard';

export interface TuiBadgeProps {
  variant?: TuiBadgeVariant;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASS: Record<TuiBadgeVariant, string> = {
  default: '',
  accent: 'tui-badge--accent',
  success: 'tui-badge--success',
  warning: 'tui-badge--warning',
  danger: 'tui-badge--danger',
  hazard: 'tui-badge--hazard',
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
