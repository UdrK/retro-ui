import type { ReactNode } from 'react';
import {
  resolvePartDecorator,
  useTuiDecorator,
  type TuiDecoratorPreset,
  type TuiNavDecorator,
} from './TuiDecoratorProvider';

export interface TuiNavItem {
  id: string;
  label: string;
  hotkey?: string;
  prefix?: string;
  active?: boolean;
}

export interface TuiSidebarProps {
  items: TuiNavItem[];
  onSelect: (id: string) => void;
  navTitle?: string;
  header?: ReactNode;
  footer?: ReactNode;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  decorator?: TuiDecoratorPreset | Partial<TuiNavDecorator>;
  className?: string;
}

/**
 * Router-agnostic BBS navigation sidebar with hotkey badges and responsive mobile drawer.
 */
export function TuiSidebar({
  items,
  onSelect,
  navTitle,
  header,
  footer,
  mobileOpen = false,
  onCloseMobile,
  decorator,
  className = '',
}: TuiSidebarProps) {
  const ctx = useTuiDecorator();
  const dec = resolvePartDecorator(ctx, 'nav', decorator);
  const showIndicator = Boolean(dec.activeIndicator || dec.inactiveIndicator);

  return (
    <>
      {mobileOpen && (
        <div
          className="tui-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`tui-sidebar ${mobileOpen ? 'is-open' : ''} ${className}`.trim()}
      >
        <div className="tui-sidebar-top">
          {header}

          {navTitle && <div className="tui-sidebar-section">{navTitle}</div>}

          <nav className="tui-nav">
            {items.map((item) => {
              const active = Boolean(item.active);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-active={active ? 'true' : 'false'}
                  onClick={() => {
                    onSelect(item.id);
                    onCloseMobile?.();
                  }}
                  className="tui-nav-item"
                >
                  <span className="tui-nav-left">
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
                  </span>
                  {item.hotkey && <span className="tui-nav-key">{item.hotkey}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {footer && <div className="tui-sidebar-bottom">{footer}</div>}
      </aside>
    </>
  );
}
