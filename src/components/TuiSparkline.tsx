export type TuiSparklineVariant = 'accent' | 'success' | 'danger';

export interface TuiSparklineProps {
  data: number[];
  min?: number;
  max?: number;
  width?: number;
  height?: number;
  label?: string;
  unit?: string;
  showAxes?: boolean;
  showGrid?: boolean;
  variant?: TuiSparklineVariant;
  className?: string;
}

const VARIANT_CLASS: Record<TuiSparklineVariant, string> = {
  accent: '',
  success: 'tui-sparkline--success',
  danger: 'tui-sparkline--danger',
};

/**
 * Lightweight SVG vector chart with optional graduated axes and grid lines.
 */
export function TuiSparkline({
  data,
  min: minProp,
  max: maxProp,
  width = 280,
  height = 84,
  label,
  unit = '',
  showAxes = true,
  showGrid = true,
  variant = 'accent',
  className = '',
}: TuiSparklineProps) {
  const safeData = data.length > 0 ? data : [0];
  const minVal = minProp ?? Math.min(...safeData);
  const maxVal = maxProp ?? Math.max(...safeData);
  const span = maxVal - minVal === 0 ? 1 : maxVal - minVal;

  const padLeft = showAxes ? 28 : 4;
  const padRight = 6;
  const padTop = 6;
  const padBottom = showAxes ? 14 : 4;
  const plotW = Math.max(10, width - padLeft - padRight);
  const plotH = Math.max(10, height - padTop - padBottom);

  const points = safeData.map((val, idx) => {
    const x =
      safeData.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (safeData.length - 1)) * plotW;
    const y = padTop + plotH - ((val - minVal) / span) * plotH;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const latest = safeData[safeData.length - 1];

  return (
    <div className={`tui-sparkline ${VARIANT_CLASS[variant]} ${className}`.trim()}>
      {(label || unit !== undefined) && (
        <div className="tui-sparkline-header">
          <span className="tui-sparkline-label">{label ?? 'SIGNAL'}</span>
          <span className="tui-sparkline-value">
            {latest}
            {unit}
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="tui-sparkline-svg"
        role="img"
        aria-label={label ? `${label}: ${latest}${unit}` : `Chart ${latest}${unit}`}
      >
        {showGrid && (
          <g className="tui-sparkline-grid">
            {[0.25, 0.5, 0.75].map((r) => {
              const y = padTop + plotH * r;
              return <line key={r} x1={padLeft} y1={y} x2={padLeft + plotW} y2={y} />;
            })}
            {[0.25, 0.5, 0.75].map((r) => {
              const x = padLeft + plotW * r;
              return <line key={r} x1={x} y1={padTop} x2={x} y2={padTop + plotH} />;
            })}
          </g>
        )}

        {showAxes && (
          <g className="tui-sparkline-axes">
            <line x1={padLeft} y1={padTop} x2={padLeft} y2={padTop + plotH} />
            <line
              x1={padLeft}
              y1={padTop + plotH}
              x2={padLeft + plotW}
              y2={padTop + plotH}
            />
            <text x={padLeft - 4} y={padTop + 6} textAnchor="end">
              {maxVal}
            </text>
            <text x={padLeft - 4} y={padTop + plotH} textAnchor="end">
              {minVal}
            </text>
          </g>
        )}

        <polyline fill="none" points={points.join(' ')} className="tui-sparkline-line" />
      </svg>
    </div>
  );
}
