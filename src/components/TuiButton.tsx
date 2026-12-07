import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type TuiButtonVariant = 'default' | 'accent' | 'danger' | 'ghost';
export type TuiButtonSize = 'md' | 'sm';

export interface TuiButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: TuiButtonVariant;
  size?: TuiButtonSize;
  hotkey?: string;
  children: ReactNode;
}

const VARIANT_CLASS: Record<TuiButtonVariant, string> = {
  default: '',
  accent: 'tui-btn--accent',
  danger: 'tui-btn--danger',
  ghost: 'tui-btn--ghost',
};

const SIZE_CLASS: Record<TuiButtonSize, string> = {
  md: '',
  sm: 'tui-btn--sm',
};

/**
 * Bracketed retro action button with optional hotkey badge.
 */
export function TuiButton({
  variant = 'default',
  size = 'md',
  hotkey,
  children,
  className = '',
  type = 'button',
  ...props
}: TuiButtonProps) {
  return (
    <button
      type={type}
      className={`tui-btn ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`.trim()}
      {...props}
    >
      {hotkey && <span className="tui-fkey-badge">{hotkey}</span>}
      <span>{children}</span>
    </button>
  );
}
