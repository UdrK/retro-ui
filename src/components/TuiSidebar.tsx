import type { ReactNode } from 'react';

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
  className = '',
}: TuiSidebarProps) {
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
                    <span className="tui-nav-arrow">{active ? '►' : ' '}</span>
                    <span className="tui-nav-label">
                      {item.prefix ? `${item.prefix} ` : ''}[{item.label}]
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
