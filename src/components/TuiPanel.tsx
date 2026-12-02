import type { ReactNode } from 'react';

export interface TuiPanelProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Secondary bordered TUI container for cards, sidebars, or grouped sections.
 */
export function TuiPanel({ title, children, className = '' }: TuiPanelProps) {
  return (
    <div className={`tui-panel ${className}`.trim()}>
      {title && <div className="tui-panel-title">[ {title} ]</div>}
      {children}
    </div>
  );
}
