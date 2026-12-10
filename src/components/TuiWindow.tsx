import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiDecoratorPreset,
  type TuiWindowDecorator,
} from './TuiDecoratorProvider';

export type TuiWindowVariant = 'default' | 'telemetry' | 'hazard';

export interface TuiWindowProps {
  title: string;
  badge?: string;
  hotkey?: string;
  variant?: TuiWindowVariant;
  decorator?: TuiDecoratorPreset | Partial<TuiWindowDecorator>;
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

const VARIANT_CLASS: Record<TuiWindowVariant, string> = {
  default: '',
  telemetry: 'tui-window--telemetry',
  hazard: 'tui-window--hazard',
};

/**
 * Retro ASCII-bordered window frame with title bar, optional hotkey badge, and footer.
 */
export function TuiWindow({
  title,
  badge,
  hotkey,
  variant = 'default',
  decorator,
  footerLeft,
  footerRight,
  children,
  className = '',
  bodyClassName = '',
}: TuiWindowProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'window', decorator);

  return (
    <div className={`tui-window ${VARIANT_CLASS[variant]} ${className}`.trim()}>
      <div className="tui-window-header">
        <div className="tui-window-title-group">
          {hotkey && <span className="tui-window-hotkey">{hotkey}</span>}
          <span className="tui-window-title">
            {dec.titlePrefix}
            {title.toUpperCase()}
            {dec.titleSuffix}
          </span>
        </div>
        {badge ? (
          <div className="tui-window-badge">
            {dec.badgePrefix}
            {badge}
            {dec.badgeSuffix}
          </div>
        ) : dec.corner ? (
          <div className="tui-window-corner">{dec.corner}</div>
        ) : null}
      </div>

      <div className={`tui-window-body ${bodyClassName}`.trim()}>{children}</div>

      {(footerLeft || footerRight) && (
        <div className="tui-window-footer">
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      )}
    </div>
  );
}
