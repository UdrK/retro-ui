import type { ReactNode } from 'react';
import type { TuiNavItem } from './TuiSidebar';

export interface TuiTopNavProps {
  items: TuiNavItem[];
  onSelect: (id: string) => void;
  right?: ReactNode;
  ariaLabel?: string;
  hideOnMobile?: boolean;
  className?: string;
}

/**
 * Horizontal BBS/TUI top navigation bar with numbered items, active arrow indicator,
 * hotkey badges, and an optional right-side status slot.
 */
export function TuiTopNav({
  items,
  onSelect,
  right,
  ariaLabel,
  hideOnMobile = false,
  className = '',
}: TuiTopNavProps) {
  return (
    <nav
      className={`tui-topnav ${hideOnMobile ? 'tui-topnav--hide-mobile' : ''} ${className}`.trim()}
      aria-label={ariaLabel}
    >
      <div className="tui-topnav-items">
        {items.map((item) => {
          const active = Boolean(item.active);
          return (
            <button
              key={item.id}
              type="button"
              data-active={active ? 'true' : 'false'}
              onClick={() => onSelect(item.id)}
              className="tui-topnav-item"
            >
              <span className="tui-nav-arrow">{active ? '►' : ' '}</span>
              <span className="tui-nav-label">
                {item.prefix ? `${item.prefix} ` : ''}[{item.label}]
              </span>
              {item.hotkey && <span className="tui-nav-key">{item.hotkey}</span>}
            </button>
          );
        })}
      </div>

      {right && <div className="tui-topnav-status">{right}</div>}
    </nav>
  );
}
