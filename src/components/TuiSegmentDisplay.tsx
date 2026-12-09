export type TuiSegmentSize = 'sm' | 'md' | 'lg';
export type TuiSegmentColor = 'accent' | 'highlight' | 'success' | 'danger';

export interface TuiSegmentDisplayProps {
  value: string | number;
  size?: TuiSegmentSize;
  color?: TuiSegmentColor;
  label?: string;
  className?: string;
}

// Segments: a(top), b(top-right), c(bottom-right), d(bottom), e(bottom-left), f(top-left), g(middle)
const DIGIT_SEGMENTS: Record<string, string> = {
  '0': 'abcdef',
  '1': 'bc',
  '2': 'abdeg',
  '3': 'abcdg',
  '4': 'bcfg',
  '5': 'acdfg',
  '6': 'acdefg',
  '7': 'abc',
  '8': 'abcdefg',
  '9': 'abcdfg',
  '-': 'g',
  'C': 'adef',
  'F': 'aefg',
  'E': 'adefg',
  'H': 'bcefg',
  'L': 'def',
  'P': 'abefg',
  'U': 'bcdef',
  ' ': '',
};

const SEGMENT_POLYGONS: Record<string, string> = {
  a: '4,2 16,2 14,5 6,5',
  b: '17,3 19,5 19,14 17,15 15,13 15,5',
  c: '17,17 19,18 19,27 17,29 15,27 15,19',
  d: '6,27 14,27 16,30 4,30',
  e: '3,17 5,19 5,27 3,29 1,27 1,18',
  f: '3,3 5,5 5,13 3,15 1,14 1,5',
  g: '4,16 6,14 14,14 16,16 14,18 6,18',
};

const SIZE_HEIGHT: Record<TuiSegmentSize, number> = {
  sm: 28,
  md: 42,
  lg: 60,
};

const COLOR_CLASS: Record<TuiSegmentColor, string> = {
  accent: '',
  highlight: 'tui-segment--highlight',
  success: 'tui-segment--success',
  danger: 'tui-segment--danger',
};

/**
 * Pure SVG 7-segment retro digital display for clocks, countdowns, and KPI readouts.
 */
export function TuiSegmentDisplay({
  value,
  size = 'md',
  color = 'accent',
  label,
  className = '',
}: TuiSegmentDisplayProps) {
  const chars = String(value).toUpperCase().split('');
  const height = SIZE_HEIGHT[size];

  return (
    <div
      className={`tui-segment ${COLOR_CLASS[color]} ${className}`.trim()}
      aria-label={label ? `${label}: ${value}` : String(value)}
    >
      {label && <div className="tui-segment-label">{label}</div>}
      <div className="tui-segment-digits" aria-hidden="true">
        {chars.map((ch, idx) => {
          if (ch === ':') {
            return (
              <svg
                key={idx}
                viewBox="0 0 8 32"
                height={height}
                className="tui-segment-svg tui-segment-colon"
              >
                <circle cx="4" cy="10" r="2" className="tui-segment-on" />
                <circle cx="4" cy="22" r="2" className="tui-segment-on" />
              </svg>
            );
          }
          if (ch === '.') {
            return (
              <svg
                key={idx}
                viewBox="0 0 8 32"
                height={height}
                className="tui-segment-svg tui-segment-dot"
              >
                <circle cx="4" cy="28" r="2" className="tui-segment-on" />
              </svg>
            );
          }
          if (ch === '°') {
            return (
              <svg
                key={idx}
                viewBox="0 0 10 32"
                height={height}
                className="tui-segment-svg"
              >
                <circle
                  cx="5"
                  cy="6"
                  r="2.5"
                  fill="none"
                  strokeWidth="1.8"
                  className="tui-segment-stroke-on"
                />
              </svg>
            );
          }
          if (ch === '%') {
            return (
              <span
                key={idx}
                className="tui-segment-char"
                style={{ fontSize: `${Math.round(height * 0.45)}px` }}
              >
                %
              </span>
            );
          }

          const active = DIGIT_SEGMENTS[ch] ?? '';
          return (
            <svg
              key={idx}
              viewBox="0 0 20 32"
              height={height}
              className="tui-segment-svg"
            >
              {Object.entries(SEGMENT_POLYGONS).map(([seg, points]) => (
                <polygon
                  key={seg}
                  points={points}
                  className={active.includes(seg) ? 'tui-segment-on' : 'tui-segment-off'}
                />
              ))}
            </svg>
          );
        })}
      </div>
    </div>
  );
}
