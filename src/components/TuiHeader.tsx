import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiDecoratorPreset,
  type TuiHeaderDecorator,
} from './TuiDecoratorProvider';

export interface TuiHeaderProps {
  brand?: ReactNode;
  meta?: ReactNode;
  title?: string;
  decorator?: TuiDecoratorPreset | Partial<TuiHeaderDecorator>;
  left?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  className?: string;
}

/**
 * Compact top header bar with structured `brand`/`meta`/`title` framing or custom `left`/`center`/`right` slots.
 */
export function TuiHeader({
  brand,
  meta,
  title,
  decorator,
  left,
  center,
  right,
  className = '',
}: TuiHeaderProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'header', decorator);

  const isStructured =
    left === undefined &&
    (brand !== undefined || meta !== undefined || title !== undefined);

  const leftContent =
    left !== undefined ? (
      left
    ) : brand !== undefined || meta !== undefined ? (
      <div className="tui-header-group">
        {brand !== undefined && (
          <span className="tui-header-brand">
            {dec.brandPrefix}
            {brand}
            {dec.brandSuffix}
          </span>
        )}
        {meta !== undefined && (
          <span className="tui-header-meta">
            {dec.metaPrefix}
            {meta}
            {dec.metaSuffix}
          </span>
        )}
      </div>
    ) : null;

  const centerContent =
    center !== undefined ? (
      center
    ) : title !== undefined ? (
      <span className="tui-header-title">{title}</span>
    ) : null;

  const rightContent = isStructured ? (
    <div className="tui-header-group">
      {right}
      {dec.corner && <span className="tui-header-corner">{dec.corner}</span>}
    </div>
  ) : (
    right
  );

  return (
    <header className={`tui-header ${className}`.trim()}>
      <div className="tui-header-slot tui-header-left">{leftContent}</div>
      {centerContent && (
        <div className="tui-header-slot tui-header-center">{centerContent}</div>
      )}
      <div className="tui-header-slot tui-header-right">{rightContent}</div>
    </header>
  );
}
