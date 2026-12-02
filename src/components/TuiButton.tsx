import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type TuiButtonVariant = 'default' | 'accent' | 'danger' | 'ghost';

export interface TuiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TuiButtonVariant;
  hotkey?: string;
  children: ReactNode;
}

const VARIANT_CLASS: Record<TuiButtonVariant, string> = {
  default: '',
  accent: 'tui-btn--accent',
  danger: 'tui-btn--danger',
  ghost: 'tui-btn--ghost',
};

/**
 * Bracketed retro action button with optional hotkey badge.
 */
export function TuiButton({
  variant = 'default',
  hotkey,
  children,
  className = '',
  type = 'button',
  ...props
}: TuiButtonProps) {
  return (
    <button
      type={type}
      className={`tui-btn ${VARIANT_CLASS[variant]} ${className}`.trim()}
      {...props}
    >
      {hotkey && <span className="tui-fkey-badge">{hotkey}</span>}
      <span>{children}</span>
    </button>
  );
}
