import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiBracketDecorator,
  type TuiDecoratorPreset,
} from './TuiDecoratorProvider';

export type TuiAlertVariant = 'info' | 'success' | 'warning' | 'hazard';

export interface TuiAlertBannerProps {
  variant?: TuiAlertVariant;
  title?: string;
  action?: ReactNode;
  decorator?: TuiDecoratorPreset | Partial<TuiBracketDecorator>;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASS: Record<TuiAlertVariant, string> = {
  info: '',
  success: 'tui-alert--success',
  warning: 'tui-alert--warning',
  hazard: 'tui-alert--hazard',
};

/**
 * Full-width retro status/deliberation banner with optional action slot.
 */
export function TuiAlertBanner({
  variant = 'info',
  title,
  action,
  decorator,
  children,
  className = '',
}: TuiAlertBannerProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'alert', decorator);

  return (
    <div
      className={`tui-alert ${VARIANT_CLASS[variant]} ${className}`.trim()}
      role={variant === 'hazard' || variant === 'warning' ? 'alert' : 'status'}
    >
      <div className="tui-alert-content">
        {title && (
          <span className="tui-alert-title">
            {dec.prefix}
            {title}
            {dec.suffix}
          </span>
        )}
        <span className="tui-alert-body">{children}</span>
      </div>
      {action && <div className="tui-alert-action">{action}</div>}
    </div>
  );
}
