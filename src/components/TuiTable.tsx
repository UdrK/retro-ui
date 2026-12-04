import type { ReactNode } from 'react';

export interface TuiTableProps {
  headers: ReactNode[];
  rows: ReactNode[][];
  emptyText?: string;
  className?: string;
}

/**
 * Compact retro data table with horizontal scroll wrapper and row hover highlight.
 */
export function TuiTable({
  headers,
  rows,
  emptyText = 'NO DATA',
  className = '',
}: TuiTableProps) {
  if (rows.length === 0) {
    return <div className="tui-table-empty">{emptyText}</div>;
  }

  return (
    <div className={`tui-table-wrap ${className}`.trim()}>
      <table className="tui-table">
        <thead>
          <tr>
            {headers.map((header, idx) => (
              <th key={idx}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td key={cIdx}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
