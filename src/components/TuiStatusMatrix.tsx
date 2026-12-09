export type TuiMatrixStatus = 'ok' | 'warn' | 'danger' | 'idle';

export interface TuiMatrixItem {
  id: string;
  label?: string;
  status: TuiMatrixStatus;
}

export interface TuiStatusMatrixProps {
  items: TuiMatrixItem[];
  columns?: number;
  cellSize?: 'sm' | 'md';
  className?: string;
}

/**
 * Compact LED/block status matrix for CPU cores, services, or node health.
 */
export function TuiStatusMatrix({
  items,
  columns = 4,
  cellSize = 'md',
  className = '',
}: TuiStatusMatrixProps) {
  return (
    <div
      className={`tui-matrix tui-matrix--${cellSize} ${className}`.trim()}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      role="list"
    >
      {items.map((item) => (
        <div
          key={item.id}
          className={`tui-matrix-cell tui-matrix-cell--${item.status}`}
          role="listitem"
          title={`${item.label ?? item.id}: ${item.status.toUpperCase()}`}
        >
          <span className="tui-matrix-dot" aria-hidden="true" />
          <span className="tui-matrix-label">{item.label ?? item.id}</span>
        </div>
      ))}
    </div>
  );
}
