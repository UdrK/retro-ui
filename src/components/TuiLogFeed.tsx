import type { ReactNode } from 'react';

export type TuiLogLevel = 'info' | 'ok' | 'warn' | 'err';

export interface TuiLogEntry {
  id?: string;
  timestamp?: string;
  level?: TuiLogLevel;
  /** Optional custom label shown in place of INFO/OK/WARN/ERR (colored by `level`). */
  levelLabel?: string;
  message: string;
  /** Optional right-aligned row actions (e.g. delete button). */
  actions?: ReactNode;
}

export interface TuiLogFeedProps {
  entries: TuiLogEntry[];
  maxHeight?: number | string;
  emptyText?: string;
  className?: string;
}

const LEVEL_TAG: Record<TuiLogLevel, string> = {
  info: 'INFO',
  ok: 'OK  ',
  warn: 'WARN',
  err: 'ERR ',
};

/**
 * Scrollable terminal log stream with timestamp and severity tags.
 */
export function TuiLogFeed({
  entries,
  maxHeight = 180,
  emptyText = 'NO LOG ENTRIES',
  className = '',
}: TuiLogFeedProps) {
  return (
    <div
      className={`tui-log-feed ${className}`.trim()}
      style={{ maxHeight }}
      role="log"
      aria-live="polite"
    >
      {entries.length === 0 ? (
        <div className="tui-log-empty">{emptyText}</div>
      ) : (
        entries.map((entry, idx) => {
          const lvl = entry.level ?? 'info';
          const label = entry.levelLabel ?? LEVEL_TAG[lvl];
          return (
            <div key={entry.id ?? idx} className="tui-log-row">
              {entry.timestamp && (
                <span className="tui-log-ts">{entry.timestamp}</span>
              )}
              <span className={`tui-log-lvl tui-log-lvl--${lvl}`}>
                [{label}]
              </span>
              <span className="tui-log-msg">{entry.message}</span>
              {entry.actions && <span className="tui-log-actions">{entry.actions}</span>}
            </div>
          );
        })
      )}
    </div>
  );
}
