export type TuiThresholdLevel = 'ok' | 'warn' | 'danger';

export interface TuiThresholdMarker {
  value: number;
  label?: string;
  level?: TuiThresholdLevel;
}

export interface TuiThresholdBarProps {
  value: number;
  min?: number;
  max?: number;
  width?: number;
  unit?: string;
  label?: string;
  thresholds?: TuiThresholdMarker[];
  showScale?: boolean;
  className?: string;
}

function resolveCellLevel(
  cellValue: number,
  thresholds: TuiThresholdMarker[]
): TuiThresholdLevel {
  const sorted = [...thresholds].sort((a, b) => a.value - b.value);
  let level: TuiThresholdLevel = 'ok';
  for (const t of sorted) {
    if (cellValue >= t.value && t.level) {
      level = t.level;
    }
  }
  return level;
}

/**
 * Large segmented telemetry meter with parametric threshold markers above the bar.
 */
export function TuiThresholdBar({
  value,
  min = 0,
  max = 100,
  width = 28,
  unit = '%',
  label,
  thresholds = [
    { value: 60, label: 'CAUTION', level: 'warn' },
    { value: 85, label: 'DANGER', level: 'danger' },
  ],
  showScale = true,
  className = '',
}: TuiThresholdBarProps) {
  const span = max - min <= 0 ? 100 : max - min;
  const clamped = Math.min(max, Math.max(min, value));
  const ratio = (clamped - min) / span;
  const filled = Math.round(ratio * width);

  return (
    <div
      className={`tui-threshold ${className}`.trim()}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={label}
    >
      <div className="tui-threshold-top">
        {label && <span className="tui-threshold-title">{label}</span>}
        <span className="tui-threshold-readout">
          {value}
          {unit}
        </span>
      </div>

      {thresholds.length > 0 && (
        <div className="tui-threshold-markers" aria-hidden="true">
          {thresholds.map((t, idx) => {
            const pct = Math.min(100, Math.max(0, ((t.value - min) / span) * 100));
            const lvl = t.level ?? 'warn';
            return (
              <span
                key={idx}
                className={`tui-threshold-marker tui-threshold-marker--${lvl}`}
                style={{ left: `${pct}%` }}
              >
                <span className="tui-threshold-marker-tag">
                  {t.label ?? `${t.value}${unit}`}
                </span>
                <span className="tui-threshold-marker-tick" />
              </span>
            );
          })}
        </div>
      )}

      <div className="tui-threshold-track" aria-hidden="true">
        {Array.from({ length: width }, (_, i) => {
          const isFilled = i < filled;
          const cellVal = min + ((i + 0.5) / width) * span;
          const lvl = isFilled ? resolveCellLevel(cellVal, thresholds) : '';
          return (
            <span
              key={i}
              className={`tui-threshold-cell ${isFilled ? `is-filled is-${lvl}` : ''}`.trim()}
            />
          );
        })}
      </div>

      {showScale && (
        <div className="tui-threshold-scale" aria-hidden="true">
          <span>
            {min}
            {unit}
          </span>
          <span>
            {Math.round(min + span / 2)}
            {unit}
          </span>
          <span>
            {max}
            {unit}
          </span>
        </div>
      )}
    </div>
  );
}
