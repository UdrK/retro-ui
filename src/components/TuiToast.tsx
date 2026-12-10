import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiBracketDecorator,
  type TuiDecoratorPreset,
} from './TuiDecoratorProvider';

export type TuiToastVariant = 'info' | 'success' | 'warning' | 'danger';
export type TuiToastPosition = 'bottom-right' | 'top-right';

export interface TuiToastProps {
  open: boolean;
  variant?: TuiToastVariant;
  position?: TuiToastPosition;
  title?: string;
  message: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
  inline?: boolean;
  decorator?: TuiDecoratorPreset | Partial<TuiBracketDecorator>;
  className?: string;
}

/**
 * Non-blocking retro corner toast notification (supports `inline` for embedded previews).
 */
export function TuiToast({
  open,
  variant = 'info',
  position = 'bottom-right',
  title,
  message,
  onClose,
  closeLabel = 'X',
  inline = false,
  decorator,
  className = '',
}: TuiToastProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'alert', decorator);

  if (!open) return null;

  return (
    <div
      className={`tui-toast tui-toast--${variant} ${
        inline ? 'tui-toast--inline' : `tui-toast--${position}`
      } ${className}`.trim()}
      role="status"
      aria-live="polite"
    >
      <div className="tui-toast-main">
        {title && (
          <div className="tui-toast-title">
            {dec.prefix}
            {title}
            {dec.suffix}
          </div>
        )}
        <div className="tui-toast-msg">{message}</div>
      </div>
      {onClose && (
        <button
          type="button"
          className="tui-toast-close"
          onClick={onClose}
          aria-label={closeLabel}
        >
          [{closeLabel}]
        </button>
      )}
    </div>
  );
}
