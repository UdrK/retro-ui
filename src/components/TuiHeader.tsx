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
      <div>{left}</div>
      {center && <div>{center}</div>}
      <div>{right}</div>
    </header>
  );
}
