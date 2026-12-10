import type { ReactNode } from 'react';

export interface FooterKeyItem {
  id: string;
  hotkey: string;
  label: string;
  active?: boolean;
  onClick: () => void;
}

export interface TuiFooterBarProps {
  items: FooterKeyItem[];
  mobileItems?: FooterKeyItem[];
  mobileAriaLabel?: string;
  right?: ReactNode;
  className?: string;
}

/**
 * Retro function-key footer bar (e.g. F1 Help, F2 Library, etc.) with optional mobile tab bar.
 */
export function TuiFooterBar({
  items,
  mobileItems,
  mobileAriaLabel,
  right,
  className = '',
}: TuiFooterBarProps) {
  const hasMobile = Boolean(mobileItems && mobileItems.length > 0);

  return (
    <>
      {hasMobile && (
        <nav className="tui-mobile-nav" aria-label={mobileAriaLabel}>
          {mobileItems!.map((tab) => (
            <button
              key={tab.id}
              type="button"
              data-active={tab.active ? 'true' : 'false'}
              onClick={tab.onClick}
              className="tui-mobile-tab"
            >
              <span className="tui-mobile-tab-key">{tab.hotkey}.</span>
              <span className="tui-mobile-tab-label">{tab.label}</span>
            </button>
          ))}
        </nav>
      )}

      <footer
        className={`tui-footer-bar ${hasMobile ? 'tui-footer-bar--has-mobile' : ''} ${className}`.trim()}
      >
        <div className="tui-footer-items">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="tui-fkey-btn"
              data-active={item.active ? 'true' : 'false'}
              onClick={item.onClick}
            >
              <span className="tui-fkey-badge">{item.hotkey}</span>
              <span className="tui-fkey-label">{item.label}</span>
            </button>
          ))}
        </div>
        {right && <div className="tui-footer-items">{right}</div>}
      </footer>
    </>
  );
}
