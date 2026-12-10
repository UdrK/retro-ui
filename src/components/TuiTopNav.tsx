import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiDecoratorPreset,
  type TuiNavDecorator,
} from './TuiDecoratorProvider';
import type { TuiNavItem } from './TuiSidebar';

export interface TuiTopNavProps {
  items: TuiNavItem[];
  onSelect: (id: string) => void;
  right?: ReactNode;
  ariaLabel?: string;
  hideOnMobile?: boolean;
  decorator?: TuiDecoratorPreset | Partial<TuiNavDecorator>;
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
  decorator,
  className = '',
}: TuiTopNavProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'nav', decorator);
  const showIndicator = Boolean(dec.activeIndicator || dec.inactiveIndicator);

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
              {showIndicator && (
                <span className="tui-nav-arrow">
                  {active ? dec.activeIndicator : dec.inactiveIndicator}
                </span>
              )}
              <span className="tui-nav-label">
                {item.prefix ? `${item.prefix} ` : ''}
                {dec.prefix}
                {item.label}
                {dec.suffix}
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
