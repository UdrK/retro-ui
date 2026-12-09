import type { ReactNode } from 'react';

export type TuiPanelVariant = 'default' | 'telemetry' | 'hazard';

export interface TuiPanelProps {
  title?: string;
  variant?: TuiPanelVariant;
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
  children,
  className = '',
}: TuiPanelProps) {
  return (
    <div className={`tui-panel ${VARIANT_CLASS[variant]} ${className}`.trim()}>
      {title && <div className="tui-panel-title">[ {title} ]</div>}
      {children}
    </div>
  );
}
