import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiBracketDecorator,
  type TuiDecoratorPreset,
} from './TuiDecoratorProvider';

export type TuiPanelVariant = 'default' | 'telemetry' | 'hazard';

export interface TuiPanelProps {
  title?: string;
  variant?: TuiPanelVariant;
  decorator?: TuiDecoratorPreset | Partial<TuiBracketDecorator>;
  children: ReactNode;
  className?: string;
}

const VARIANT_CLASS: Record<TuiPanelVariant, string> = {
  default: '',
  telemetry: 'tui-panel--telemetry',
  hazard: 'tui-panel--hazard',
};

/**
 * Secondary bordered TUI container for cards, sidebars, or grouped sections.
 */
export function TuiPanel({
  title,
  variant = 'default',
  decorator,
  children,
  className = '',
}: TuiPanelProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'panel', decorator);

  return (
    <div className={`tui-panel ${VARIANT_CLASS[variant]} ${className}`.trim()}>
      {title && (
        <div className="tui-panel-title">
          {dec.prefix}
          {title}
          {dec.suffix}
        </div>
      )}
      {children}
    </div>
  );
}
