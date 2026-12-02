export interface CrtScanlinesProps {
  enabled?: boolean;
}

/**
 * Optional fixed CRT scanlines shader overlay.
 */
export function CrtScanlines({ enabled = true }: CrtScanlinesProps) {
  if (!enabled) return null;
  return <div className="tui-crt-scanlines" aria-hidden="true" />;
}
