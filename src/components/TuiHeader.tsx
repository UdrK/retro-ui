import type { ReactNode } from 'react';

export interface TuiHeaderProps {
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  className?: string;
}

/**
 * Compact top header bar with left, center, and right slots.
 */
export function TuiHeader({ left, center, right, className = '' }: TuiHeaderProps) {
  return (
    <header className={`tui-header ${className}`.trim()}>
      <div className="tui-header-slot tui-header-left">{left}</div>
      {center && <div className="tui-header-slot tui-header-center">{center}</div>}
      <div className="tui-header-slot tui-header-right">{right}</div>
    </header>
  );
}
