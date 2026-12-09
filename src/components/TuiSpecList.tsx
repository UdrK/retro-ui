import type { ReactNode } from 'react';

export interface TuiSpecItem {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}

export interface TuiSpecListProps {
  items: TuiSpecItem[];
  dense?: boolean;
  className?: string;
}

/**
 * High-density technical key-value metadata block with dotted leaders.
 */
export function TuiSpecList({
  items,
  dense = false,
  className = '',
}: TuiSpecListProps) {
  return (
    <dl className={`tui-spec-list ${dense ? 'tui-spec-list--dense' : ''} ${className}`.trim()}>
      {items.map((item) => (
        <div key={item.label} className="tui-spec-row">
          <dt className="tui-spec-key">{item.label}</dt>
          <span className="tui-spec-dots" aria-hidden="true" />
          <dd className={`tui-spec-val ${item.highlight ? 'is-highlight' : ''}`.trim()}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
