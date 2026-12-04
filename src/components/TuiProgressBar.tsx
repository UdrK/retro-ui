export interface TuiProgressBarProps {
  value: number;
  max?: number;
  width?: number;
  showPercent?: boolean;
  className?: string;
}

/**
 * Pixel-aligned retro block progress bar (`[████████░░░░] 50%`).
 */
export function TuiProgressBar({
  value,
  max = 100,
  width = 20,
  showPercent = true,
  className = '',
}: TuiProgressBarProps) {
  const safeMax = max <= 0 ? 100 : max;
  const ratio = Math.min(1, Math.max(0, value / safeMax));
  const filled = Math.round(ratio * width);
  const percent = Math.round(ratio * 100);

  return (
    <span
      className={`tui-progress ${className}`.trim()}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={safeMax}
    >
      <span className="tui-progress-wrap">
        <span>[</span>
        <span className="tui-progress-track" aria-hidden="true">
          {Array.from({ length: width }, (_, i) => (
            <span
              key={i}
              className={`tui-progress-cell ${i < filled ? 'is-filled' : ''}`.trim()}
            />
          ))}
        </span>
        <span>]</span>
      </span>
      {showPercent && <span>{percent}%</span>}
    </span>
  );
}
