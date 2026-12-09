export type CrtScanlinesIntensity = 'subtle' | 'medium' | 'heavy';

export interface CrtScanlinesProps {
  enabled?: boolean;
  intensity?: CrtScanlinesIntensity;
}

const INTENSITY_CLASS: Record<CrtScanlinesIntensity, string> = {
  subtle: '',
  medium: 'tui-crt-scanlines--medium',
  heavy: 'tui-crt-scanlines--heavy',
};

/**
 * Optional fixed CRT scanlines shader overlay with configurable intensity.
 */
export function CrtScanlines({
  enabled = true,
  intensity = 'subtle',
}: CrtScanlinesProps) {
  if (!enabled) return null;
  const classes = ['tui-crt-scanlines', INTENSITY_CLASS[intensity]]
    .filter(Boolean)
    .join(' ');
  return <div className={classes} aria-hidden="true" />;
}
