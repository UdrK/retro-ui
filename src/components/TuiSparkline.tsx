import { useMemo, useRef, useState } from 'react';

export type TuiSparklineVariant = 'accent' | 'success' | 'danger' | 'highlight' | 'muted';

export interface TuiSparklineSeries {
  label: string;
  data: (number | null)[];
  variant?: TuiSparklineVariant;
}

export interface TuiSparklineThreshold {
  value: number;
  label?: string;
  variant?: TuiSparklineVariant;
}

export interface TuiSparklineProps {
  data?: (number | null)[];
  series?: TuiSparklineSeries[];
  min?: number;
  max?: number;
  width?: number;
  height?: number;
  label?: string;
  unit?: string;
  xLabels?: string[];
  formatValue?: (val: number) => string;
  showAxes?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  legendPosition?: 'top' | 'bottom';
  showStats?: boolean;
  fill?: boolean;
  thresholds?: TuiSparklineThreshold[];
  interactive?: boolean;
  pinnedIndex?: number | null;
  pinnedLabels?: string[];
  showPinnedTooltip?: boolean;
  onPointClick?: (index: number) => void;
  variant?: TuiSparklineVariant;
  className?: string;
}

const VARIANT_CLASS: Record<TuiSparklineVariant, string> = {
  accent: '',
  success: 'tui-sparkline--success',
  danger: 'tui-sparkline--danger',
  highlight: 'tui-sparkline--highlight',
  muted: 'tui-sparkline--muted',
};

const VARIANT_COLOR: Record<TuiSparklineVariant, string> = {
  accent: 'var(--theme-accent)',
  success: 'var(--theme-success)',
  danger: 'var(--theme-danger)',
  highlight: 'var(--theme-highlight)',
  muted: 'var(--theme-muted)',
};

const DEFAULT_PALETTE: TuiSparklineVariant[] = ['accent', 'highlight', 'success', 'danger', 'muted'];

function defaultFormatValue(v: number): string {
  if (Math.abs(v) >= 1000) return `${(v / 1000).toFixed(1)}k`;
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

interface SegmentPoint {
  x: number;
  y: number;
  idx: number;
  val: number;
}

function splitSegments(
  values: (number | null)[],
  pointCount: number,
  padLeft: number,
  padTop: number,
  plotW: number,
  plotH: number,
  minVal: number,
  span: number
): SegmentPoint[][] {
  const segments: SegmentPoint[][] = [];
  let current: SegmentPoint[] = [];

  for (let idx = 0; idx < values.length; idx++) {
    const val = values[idx];
    if (val === null || Number.isNaN(val)) {
      if (current.length > 0) {
        segments.push(current);
        current = [];
      }
      continue;
    }
    const x =
      pointCount <= 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (pointCount - 1)) * plotW;
    const y = padTop + plotH - ((val - minVal) / span) * plotH;
    current.push({ x, y, idx, val });
  }
  if (current.length > 0) {
    segments.push(current);
  }
  return segments;
}

function getLatestNumeric(values: (number | null)[]): number | null {
  for (let i = values.length - 1; i >= 0; i--) {
    const v = values[i];
    if (v !== null && !Number.isNaN(v)) return v;
  }
  return null;
}

/**
 * Lightweight SVG telemetry chart supporting single or multi-series lines,
 * graduated X/Y axes, threshold markers, area fill, and hover crosshair.
 */
export function TuiSparkline({
  data,
  series: seriesProp,
  min: minProp,
  max: maxProp,
  width = 280,
  height = 84,
  label,
  unit = '',
  xLabels,
  formatValue = defaultFormatValue,
  showAxes = true,
  showGrid = true,
  showLegend: showLegendProp,
  legendPosition = 'bottom',
  showStats = false,
  fill = false,
  thresholds = [],
  interactive = true,
  pinnedIndex = null,
  pinnedLabels,
  showPinnedTooltip = false,
  onPointClick,
  variant = 'accent',
  className = '',
}: TuiSparklineProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const normalizedSeries: TuiSparklineSeries[] = useMemo(() => {
    if (seriesProp && seriesProp.length > 0) {
      return seriesProp.map((s, idx) => ({
        ...s,
        variant: s.variant ?? DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length],
      }));
    }
    return [
      {
        label: label ?? 'SIGNAL',
        data: data && data.length > 0 ? data : [0],
        variant,
      },
    ];
  }, [seriesProp, data, label, variant]);

  const pointCount = useMemo(
    () => Math.max(1, ...normalizedSeries.map((s) => s.data.length)),
    [normalizedSeries]
  );

  const allNumeric = useMemo(() => {
    const vals: number[] = [];
    for (const s of normalizedSeries) {
      for (const v of s.data) {
        if (v !== null && !Number.isNaN(v)) vals.push(v);
      }
    }
    for (const th of thresholds) {
      vals.push(th.value);
    }
    return vals.length > 0 ? vals : [0];
  }, [normalizedSeries, thresholds]);

  const minVal = minProp ?? Math.min(...allNumeric);
  const maxVal = maxProp ?? Math.max(...allNumeric);
  const span = maxVal - minVal === 0 ? 1 : maxVal - minVal;

  const avgVal = useMemo(() => {
    const primary = normalizedSeries[0]?.data ?? [];
    const nums = primary.filter((v): v is number => v !== null && !Number.isNaN(v));
    if (nums.length === 0) return 0;
    return nums.reduce((acc, v) => acc + v, 0) / nums.length;
  }, [normalizedSeries]);

  const padLeft = showAxes ? 36 : 4;
  const padRight = thresholds.some((t) => t.label) ? 28 : 6;
  const padTop = 8;
  const padBottom = showAxes ? 16 : 4;
  const plotW = Math.max(10, width - padLeft - padRight);
  const plotH = Math.max(10, height - padTop - padBottom);
  const baseLineY = padTop + plotH;

  const computedSeries = useMemo(
    () =>
      normalizedSeries.map((s) => ({
        ...s,
        color: VARIANT_COLOR[s.variant ?? 'accent'],
        segments: splitSegments(s.data, pointCount, padLeft, padTop, plotW, plotH, minVal, span),
      })),
    [normalizedSeries, pointCount, padLeft, padTop, plotW, plotH, minVal, span]
  );

  const showLegend = showLegendProp ?? computedSeries.length > 1;
  const primarySeries = computedSeries[0];
  const latestPrimary = getLatestNumeric(primarySeries.data);

  const activeIdx = hoverIdx !== null && hoverIdx < pointCount ? hoverIdx : null;
  const activeValue =
    activeIdx !== null ? primarySeries.data[activeIdx] ?? latestPrimary : latestPrimary;
  const activeXLabel = activeIdx !== null && xLabels ? xLabels[activeIdx] : undefined;

  const getIndexFromPointer = (clientX: number): number | null => {
    if (!svgRef.current || pointCount <= 1) return pointCount === 1 ? 0 : null;
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const svgX = ((clientX - rect.left) / rect.width) * width;
    const clamped = Math.max(padLeft, Math.min(padLeft + plotW, svgX));
    return Math.round(((clamped - padLeft) / plotW) * (pointCount - 1));
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!interactive || pointCount <= 1) return;
    const idx = getIndexFromPointer(e.clientX);
    if (idx !== null) setHoverIdx(idx);
  };

  const handleClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!onPointClick) return;
    const idx = getIndexFromPointer(e.clientX);
    if (idx !== null) onPointClick(idx);
  };

  const xTickIndices = useMemo(() => {
    if (!xLabels || xLabels.length === 0) return [];
    if (xLabels.length === 1) return [0];
    if (xLabels.length === 2) return [0, 1];
    return [0, Math.floor((xLabels.length - 1) / 2), xLabels.length - 1];
  }, [xLabels]);

  const hoverX =
    activeIdx !== null
      ? pointCount <= 1
        ? padLeft + plotW / 2
        : padLeft + (activeIdx / (pointCount - 1)) * plotW
      : null;

  const validPinnedIdx =
    pinnedIndex !== null && pinnedIndex >= 0 && pinnedIndex < pointCount ? pinnedIndex : null;
  const pinnedX =
    validPinnedIdx !== null
      ? pointCount <= 1
        ? padLeft + plotW / 2
        : padLeft + (validPinnedIdx / (pointCount - 1)) * plotW
      : null;

  const pinnedAnchorY = useMemo(() => {
    if (validPinnedIdx === null) return null;
    for (const s of computedSeries) {
      const v = s.data[validPinnedIdx];
      if (v !== null && v !== undefined && !Number.isNaN(v)) {
        return padTop + plotH - ((v - minVal) / span) * plotH;
      }
    }
    return padTop + plotH / 2;
  }, [validPinnedIdx, computedSeries, padTop, plotH, minVal, span]);

  const pinnedTitle =
    validPinnedIdx !== null ? pinnedLabels?.[validPinnedIdx] ?? xLabels?.[validPinnedIdx] : undefined;

  const legendNode = showLegend ? (
    <div className="tui-sparkline-legend">
      {computedSeries.map((s, idx) => {
        const val =
          activeIdx !== null
            ? s.data[activeIdx] ?? getLatestNumeric(s.data)
            : getLatestNumeric(s.data);
        return (
          <span key={`${s.label}-${idx}`} className="tui-sparkline-legend-item">
            <span className="tui-sparkline-swatch" style={{ backgroundColor: s.color }} />
            <span className="tui-sparkline-legend-label">{s.label}</span>
            <span className="tui-sparkline-legend-val" style={{ color: s.color }}>
              {val !== null && val !== undefined ? `${formatValue(val)}${unit}` : '--'}
            </span>
          </span>
        );
      })}
    </div>
  ) : null;

  return (
    <div className={`tui-sparkline ${VARIANT_CLASS[variant]} ${className}`.trim()}>
      {(label || unit !== undefined || showStats) && (
        <div className="tui-sparkline-header">
          <span className="tui-sparkline-label">
            {label ?? 'SIGNAL'}
            {activeXLabel ? ` // ${activeXLabel}` : ''}
          </span>
          <div className="tui-sparkline-header-right">
            {showStats && (
              <span className="tui-sparkline-stats">
                MIN {formatValue(minVal)} · AVG {formatValue(avgVal)} · MAX {formatValue(maxVal)}
                {unit}
              </span>
            )}
            <span className="tui-sparkline-value">
              {activeValue !== null ? `${formatValue(activeValue)}${unit}` : '--'}
            </span>
          </div>
        </div>
      )}

      {legendPosition === 'top' && legendNode}

      <div className="tui-sparkline-canvas">
        <svg
        ref={svgRef}
        viewBox={`0 0 ${width} ${height}`}
        className={`tui-sparkline-svg ${onPointClick ? 'tui-sparkline-svg--clickable' : ''}`.trim()}
        role="img"
        aria-label={
          label
            ? `${label}: ${latestPrimary !== null ? formatValue(latestPrimary) : '--'}${unit}`
            : `Chart ${latestPrimary !== null ? formatValue(latestPrimary) : '--'}${unit}`
        }
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoverIdx(null)}
        onClick={handleClick}
      >
        {showGrid && (
          <g className="tui-sparkline-grid">
            {[0.25, 0.5, 0.75].map((r) => {
              const y = padTop + plotH * r;
              return <line key={`h-${r}`} x1={padLeft} y1={y} x2={padLeft + plotW} y2={y} />;
            })}
            {[0.25, 0.5, 0.75].map((r) => {
              const x = padLeft + plotW * r;
              return <line key={`v-${r}`} x1={x} y1={padTop} x2={x} y2={baseLineY} />;
            })}
          </g>
        )}

        {thresholds.map((th, i) => {
          const y = padTop + plotH - ((th.value - minVal) / span) * plotH;
          if (y < padTop - 2 || y > baseLineY + 2) return null;
          const color = VARIANT_COLOR[th.variant ?? 'danger'];
          return (
            <g key={`th-${i}`} className="tui-sparkline-threshold">
              <line
                x1={padLeft}
                y1={y}
                x2={padLeft + plotW}
                y2={y}
                stroke={color}
              />
              {th.label && (
                <text x={padLeft + plotW + 3} y={y + 3} fill={color}>
                  {th.label}
                </text>
              )}
            </g>
          );
        })}

        {showAxes && (
          <g className="tui-sparkline-axes">
            <line x1={padLeft} y1={padTop} x2={padLeft} y2={baseLineY} />
            <line x1={padLeft} y1={baseLineY} x2={padLeft + plotW} y2={baseLineY} />
            <text x={padLeft - 4} y={padTop + 6} textAnchor="end">
              {formatValue(maxVal)}
            </text>
            <text x={padLeft - 4} y={padTop + plotH / 2 + 3} textAnchor="end">
              {formatValue(minVal + span / 2)}
            </text>
            <text x={padLeft - 4} y={baseLineY} textAnchor="end">
              {formatValue(minVal)}
            </text>

            {xLabels &&
              xTickIndices.map((idx, pos) => {
                const x =
                  pointCount <= 1
                    ? padLeft + plotW / 2
                    : padLeft + (idx / (pointCount - 1)) * plotW;
                const anchor = pos === 0 ? 'start' : pos === xTickIndices.length - 1 ? 'end' : 'middle';
                return (
                  <text key={`x-${idx}`} x={x} y={baseLineY + 11} textAnchor={anchor}>
                    {xLabels[idx]}
                  </text>
                );
              })}
          </g>
        )}

        {computedSeries.map((s, sIdx) =>
          s.segments.map((seg, segIdx) => {
            const pts = seg.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
            const first = seg[0];
            const last = seg[seg.length - 1];
            const areaPts = `${first.x.toFixed(1)},${baseLineY.toFixed(1)} ${pts} ${last.x.toFixed(1)},${baseLineY.toFixed(1)}`;
            return (
              <g key={`s-${sIdx}-${segIdx}`}>
                {fill && seg.length > 1 && (
                  <polygon
                    points={areaPts}
                    fill={s.color}
                    fillOpacity={0.14}
                    className="tui-sparkline-area"
                  />
                )}
                {seg.length > 1 ? (
                  <polyline
                    fill="none"
                    points={pts}
                    stroke={s.color}
                    className="tui-sparkline-line"
                  />
                ) : (
                  <circle cx={first.x} cy={first.y} r={2.2} fill={s.color} />
                )}
              </g>
            );
          })
        )}

        {pinnedX !== null && validPinnedIdx !== null && (
          <g className="tui-sparkline-pinned">
            <line x1={pinnedX} y1={padTop} x2={pinnedX} y2={baseLineY} />
            {computedSeries.map((s, idx) => {
              const v = s.data[validPinnedIdx];
              if (v === null || v === undefined || Number.isNaN(v)) return null;
              const y = padTop + plotH - ((v - minVal) / span) * plotH;
              return (
                <circle
                  key={`pin-${idx}`}
                  cx={pinnedX}
                  cy={y}
                  r={3.5}
                  fill="var(--theme-bg)"
                  stroke={s.color}
                  strokeWidth={1.8}
                />
              );
            })}
          </g>
        )}

        {hoverX !== null && activeIdx !== null && (
          <g className="tui-sparkline-crosshair">
            <line x1={hoverX} y1={padTop} x2={hoverX} y2={baseLineY} />
            {computedSeries.map((s, idx) => {
              const v = s.data[activeIdx];
              if (v === null || v === undefined || Number.isNaN(v)) return null;
              const y = padTop + plotH - ((v - minVal) / span) * plotH;
              return <circle key={`hc-${idx}`} cx={hoverX} cy={y} r={2.8} fill={s.color} />;
            })}
          </g>
        )}
        </svg>

        {showPinnedTooltip && validPinnedIdx !== null && pinnedX !== null && pinnedAnchorY !== null && (
          <div
            className="tui-sparkline-tooltip"
            style={{
              ...(pinnedX > width * 0.65
                ? { right: `${((width - pinnedX) / width) * 100}%`, marginRight: '8px' }
                : { left: `${(pinnedX / width) * 100}%`, marginLeft: '8px' }),
              ...(pinnedAnchorY > height * 0.55
                ? { bottom: `${((height - pinnedAnchorY) / height) * 100}%` }
                : { top: `${(pinnedAnchorY / height) * 100}%` }),
            }}
          >
            {pinnedTitle && <div className="tui-sparkline-tooltip-time">{pinnedTitle}</div>}
            <div className="tui-sparkline-tooltip-rows">
              {computedSeries.map((s, idx) => {
                const v = s.data[validPinnedIdx];
                if (v === null || v === undefined || Number.isNaN(v)) return null;
                return (
                  <div key={`tt-${s.label}-${idx}`} className="tui-sparkline-tooltip-row">
                    <span className="tui-sparkline-swatch" style={{ backgroundColor: s.color }} />
                    <span className="tui-sparkline-tooltip-label">{s.label}</span>
                    <span className="tui-sparkline-tooltip-val" style={{ color: s.color }}>
                      {formatValue(v)}
                      {unit}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {legendPosition === 'bottom' && legendNode}
    </div>
  );
}
