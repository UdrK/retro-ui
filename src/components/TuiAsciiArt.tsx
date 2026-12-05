import type { CSSProperties, ReactNode } from 'react';

export interface TuiAsciiArtProps {
  /** Preformatted ASCII art string or custom <pre> elements. */
  children: ReactNode;
  /** Optional font-size override for the <pre> element (e.g. '10px', '0.5rem'). */
  fontSize?: string | number;
  className?: string;
  preClassName?: string;
  ariaHidden?: boolean;
  style?: CSSProperties;
}

/**
 * Scroll-safe ASCII/ANSI art banner using `--theme-font-ascii`.
 */
export function TuiAsciiArt({
  children,
  fontSize,
  className = '',
  preClassName = '',
  ariaHidden = true,
  style,
}: TuiAsciiArtProps) {
  const preStyle: CSSProperties | undefined =
    fontSize !== undefined ? { fontSize, ...style } : style;

  return (
    <div
      className={`tui-ascii-wrap ${className}`.trim()}
      aria-hidden={ariaHidden || undefined}
    >
      {typeof children === 'string' ? (
        <pre
          className={`tui-ascii-banner ${preClassName}`.trim()}
          style={preStyle}
        >
          {children}
        </pre>
      ) : (
        children
      )}
    </div>
  );
}
