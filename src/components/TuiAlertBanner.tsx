import type { ReactNode } from 'react';

export type TuiAlertVariant = 'info' | 'success' | 'warning' | 'hazard';

export interface TuiAlertBannerProps {
  variant?: TuiAlertVariant;
  title?: string;
  action?: ReactNode;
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
  children,
  className = '',
}: TuiAlertBannerProps) {
  return (
    <div
      className={`tui-alert ${VARIANT_CLASS[variant]} ${className}`.trim()}
      role={variant === 'hazard' || variant === 'warning' ? 'alert' : 'status'}
    >
      <div className="tui-alert-content">
        {title && <span className="tui-alert-title">[ {title} ]</span>}
        <span className="tui-alert-body">{children}</span>
      </div>
      {action && <div className="tui-alert-action">{action}</div>}
    </div>
  );
}
