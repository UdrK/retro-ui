export type TuiProgressBarVariant = 'default' | 'segmented';

export interface TuiProgressBarProps {
  value: number;
  max?: number;
  width?: number;
  showPercent?: boolean;
  variant?: TuiProgressBarVariant;
  className?: string;
}

function getSegmentZoneClass(index: number, width: number): string {
  const posRatio = (index + 1) / width;
  if (posRatio > 0.85) return 'is-danger';
  if (posRatio > 0.6) return 'is-warn';
  return 'is-ok';
}

/**
 * Pixel-aligned retro block progress bar (`[████████░░░░] 50%`).
 */
export function TuiProgressBar({
  value,
  max = 100,
  width = 20,
  showPercent = true,
  variant = 'default',
  className = '',
}: TuiProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const ratio = Math.min(1, Math.max(0, value / safeMax));
  const filled = Math.round(ratio * width);
  const percent = Math.round(ratio * 100);

  return (
    <span
      className={`tui-progress ${variant === 'segmented' ? 'tui-progress--segmented' : ''} ${className}`.trim()}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={safeMax}
    >
      <span className="tui-progress-wrap">
        <span>[</span>
        <span className="tui-progress-track" aria-hidden="true">
          {Array.from({ length: width }, (_, i) => {
            const isFilled = i < filled;
            const zoneClass =
              isFilled && variant === 'segmented'
                ? getSegmentZoneClass(i, width)
                : '';
            return (
              <span
                key={i}
                className={`tui-progress-cell ${isFilled ? 'is-filled' : ''} ${zoneClass}`.trim()}
              />
            );
          })}
        </span>
        <span>]</span>
      </span>
      {showPercent && <span>{percent}%</span>}
    </span>
  );
}
