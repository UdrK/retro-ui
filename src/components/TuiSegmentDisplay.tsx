export type TuiSegmentSize = 'sm' | 'md' | 'lg';
export type TuiSegmentColor = 'accent' | 'highlight' | 'success' | 'danger';
export type TuiSegmentCount = 7 | 14;

export interface TuiSegmentDisplayProps {
  value: string | number;
  size?: TuiSegmentSize;
  color?: TuiSegmentColor;
  segments?: TuiSegmentCount;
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

// 14-segment layout: a,b,c,d,e,f (outer) + g1,g2 (middle) + h,i,j (top inner) + k,l,m (bottom inner)
const SEGMENT_14_POLYGONS: Record<string, string> = {
  a: '4,2 16,2 14,4.5 6,4.5',
  b: '17,3 19,5 19,14.5 17,15.5 15.5,14 15.5,5',
  c: '17,16.5 19,17.5 19,27 17,29 15.5,27 15.5,18',
  d: '6,27.5 14,27.5 16,30 4,30',
  e: '3,16.5 4.5,18 4.5,27 3,29 1,27 1,17.5',
  f: '3,3 4.5,5 4.5,14 3,15.5 1,14.5 1,5',
  g1: '3.5,16 5,14.7 9,14.7 9.5,16 9,17.3 5,17.3',
  g2: '10.5,16 11,14.7 15,14.7 16.5,16 15,17.3 11,17.3',
  h: '5.3,5.5 6.8,5.5 8.8,12 8.4,14 7,13 5.3,7.5',
  i: '9.1,5.2 10.9,5.2 10.9,14 10,15 9.1,14',
  j: '14.7,5.5 14.7,7.5 13,13 11.6,14 11.2,12 13.2,5.5',
  k: '8.4,18 8.8,20 6.8,26.5 5.3,26.5 5.3,24.5 7,19',
  l: '10,17 10.9,18 10.9,26.8 9.1,26.8 9.1,18',
  m: '11.6,18 13,19 14.7,24.5 14.7,26.5 13.2,26.5 11.2,20',
};

const DIGIT_SEGMENTS_14: Record<string, string[]> = {
  '0': ['a', 'b', 'c', 'd', 'e', 'f', 'j', 'k'],
  '1': ['b', 'c'],
  '2': ['a', 'b', 'd', 'e', 'g1', 'g2'],
  '3': ['a', 'b', 'c', 'd', 'g1', 'g2'],
  '4': ['b', 'c', 'f', 'g1', 'g2'],
  '5': ['a', 'c', 'd', 'f', 'g1', 'g2'],
  '6': ['a', 'c', 'd', 'e', 'f', 'g1', 'g2'],
  '7': ['a', 'b', 'c'],
  '8': ['a', 'b', 'c', 'd', 'e', 'f', 'g1', 'g2'],
  '9': ['a', 'b', 'c', 'd', 'f', 'g1', 'g2'],
  '-': ['g1', 'g2'],
  '+': ['g1', 'g2', 'i', 'l'],
  '/': ['j', 'k'],
  '%': ['f', 'c', 'j', 'k'],
  A: ['a', 'b', 'c', 'e', 'f', 'g1', 'g2'],
  B: ['a', 'b', 'c', 'd', 'g2', 'i', 'l'],
  C: ['a', 'd', 'e', 'f'],
  D: ['a', 'b', 'c', 'd', 'i', 'l'],
  E: ['a', 'd', 'e', 'f', 'g1', 'g2'],
  F: ['a', 'e', 'f', 'g1'],
  G: ['a', 'c', 'd', 'e', 'f', 'g2'],
  H: ['b', 'c', 'e', 'f', 'g1', 'g2'],
  I: ['a', 'd', 'i', 'l'],
  J: ['b', 'c', 'd', 'e'],
  K: ['e', 'f', 'g1', 'j', 'm'],
  L: ['d', 'e', 'f'],
  M: ['b', 'c', 'e', 'f', 'h', 'j'],
  N: ['b', 'c', 'e', 'f', 'h', 'm'],
  O: ['a', 'b', 'c', 'd', 'e', 'f'],
  P: ['a', 'b', 'e', 'f', 'g1', 'g2'],
  Q: ['a', 'b', 'c', 'd', 'e', 'f', 'm'],
  R: ['a', 'b', 'e', 'f', 'g1', 'g2', 'm'],
  S: ['a', 'c', 'd', 'f', 'g1', 'g2'],
  T: ['a', 'i', 'l'],
  U: ['b', 'c', 'd', 'e', 'f'],
  V: ['e', 'f', 'j', 'k'],
  W: ['b', 'c', 'e', 'f', 'k', 'm'],
  X: ['h', 'j', 'k', 'm'],
  Y: ['h', 'j', 'l'],
  Z: ['a', 'd', 'j', 'k'],
  ' ': [],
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
 * Pure SVG 7-segment or 14-segment retro digital display for clocks, countdowns, and KPI readouts.
 */
export function TuiSegmentDisplay({
  value,
  size = 'md',
  color = 'accent',
  segments = 7,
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
          if (ch === '%' && segments === 7) {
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

          if (segments === 14) {
            const active14 = DIGIT_SEGMENTS_14[ch] ?? [];
            return (
              <svg
                key={idx}
                viewBox="0 0 20 32"
                height={height}
                className="tui-segment-svg"
              >
                {Object.entries(SEGMENT_14_POLYGONS).map(([seg, points]) => (
                  <polygon
                    key={seg}
                    points={points}
                    className={active14.includes(seg) ? 'tui-segment-on' : 'tui-segment-off'}
                  />
                ))}
              </svg>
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
