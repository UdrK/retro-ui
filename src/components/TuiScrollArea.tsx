import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

export type TuiScrollDirection = 'vertical' | 'horizontal' | 'both';

export interface TuiScrollAreaProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  maxHeight?: number | string;
  direction?: TuiScrollDirection;
  bordered?: boolean;
  gutter?: boolean;
}

const DIRECTION_CLASS: Record<TuiScrollDirection, string> = {
  vertical: 'tui-scroll-area--y',
  horizontal: 'tui-scroll-area--x',
  both: 'tui-scroll-area--both',
};

/**
 * Theme-aware scrollable container with sharp BBS scrollbars across browsers.
 */
export function TuiScrollArea({
  children,
  maxHeight,
  direction = 'vertical',
  bordered = false,
  gutter = false,
  className = '',
  style,
  ...props
}: TuiScrollAreaProps) {
  const mergedStyle: CSSProperties | undefined =
    maxHeight !== undefined ? { maxHeight, ...style } : style;

  return (
    <div
      className={`tui-scroll-area ${DIRECTION_CLASS[direction]} ${
        bordered ? 'tui-scroll-area--bordered' : ''
      } ${gutter ? 'tui-scroll-area--gutter' : ''} ${className}`.trim()}
      style={mergedStyle}
      {...props}
    >
      {children}
    </div>
  );
}
