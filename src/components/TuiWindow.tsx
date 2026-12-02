import type { ReactNode } from 'react';

export interface TuiWindowProps {
  title: string;
  badge?: string;
  hotkey?: string;
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

/**
 * Retro ASCII-bordered window frame with title bar, optional hotkey badge, and footer.
 */
export function TuiWindow({
  title,
  badge,
  hotkey,
  footerLeft,
  footerRight,
  children,
  className = '',
  bodyClassName = '',
}: TuiWindowProps) {
  return (
    <div className={`tui-window ${className}`.trim()}>
      <div className="tui-window-header">
        <div className="tui-window-title-group">
          {hotkey && <span className="tui-window-hotkey">{hotkey}</span>}
          <span className="tui-window-title">┌──[ {title.toUpperCase()} ]</span>
        </div>
        {badge ? (
          <div className="tui-window-badge">[ {badge} ]──┐</div>
        ) : (
          <div className="tui-window-corner">──┐</div>
        )}
      </div>

      <div className={`tui-window-body ${bodyClassName}`.trim()}>{children}</div>

      {(footerLeft || footerRight) && (
        <div className="tui-window-footer">
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </div>
      )}
    </div>
  );
}
