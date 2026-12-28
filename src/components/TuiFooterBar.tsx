import type { ReactNode } from 'react';

export type TuiFooterMobileVariant = 'classic' | 'piano' | 'led';

export interface FooterKeyItem {
  id: string;
  hotkey?: string;
  label: string;
  active?: boolean;
  onClick: () => void;
}

export interface TuiFooterBarProps {
  items: FooterKeyItem[];
  actions?: FooterKeyItem[];
  mobileItems?: FooterKeyItem[];
  mobileVariant?: TuiFooterMobileVariant;
  mobileAriaLabel?: string;
  right?: ReactNode;
  className?: string;
}

function renderKeyButton(item: FooterKeyItem) {
  return (
    <button
      key={item.id}
      type="button"
      className="tui-fkey-btn"
      data-active={item.active ? 'true' : 'false'}
      onClick={item.onClick}
    >
      {item.hotkey && <span className="tui-fkey-badge">{item.hotkey}</span>}
      <span className="tui-fkey-label">{item.label}</span>
    </button>
  );
}

/**
 * Retro function-key footer bar (e.g. F1 Help, F2 Library, etc.) with optional mobile tab bar.
 */
export function TuiFooterBar({
  items,
  actions,
  mobileItems,
  mobileVariant = 'classic',
  mobileAriaLabel,
  right,
  className = '',
}: TuiFooterBarProps) {
  const hasMobile = Boolean(mobileItems && mobileItems.length > 0);
  const hasActions = Boolean(actions && actions.length > 0);
  const isDeckMobile = mobileVariant === 'piano' || mobileVariant === 'led';

  return (
    <>
      {hasMobile && (
        <nav
          className={
            isDeckMobile
              ? `tui-mobile-nav tui-deck tui-deck--${mobileVariant} tui-deck--md`
              : 'tui-mobile-nav'
          }
          aria-label={mobileAriaLabel}
        >
          {mobileItems!.map((tab) => {
            const active = Boolean(tab.active);
            if (isDeckMobile) {
              return (
                <button
                  key={tab.id}
                  type="button"
                  data-active={active ? 'true' : 'false'}
                  onClick={tab.onClick}
                  className="tui-deck-btn"
                >
                  {mobileVariant === 'led' && <span className="tui-deck-led" aria-hidden="true" />}
                  <span className="tui-deck-content">
                    {mobileVariant === 'piano' && (
                      <span className="tui-deck-dot" aria-hidden="true">
                        {active ? '●' : '○'}
                      </span>
                    )}
                    {tab.hotkey && <span className="tui-deck-key">{tab.hotkey}</span>}
                    <span className="tui-deck-label">{tab.label}</span>
                  </span>
                </button>
              );
            }
            return (
              <button
                key={tab.id}
                type="button"
                data-active={active ? 'true' : 'false'}
                onClick={tab.onClick}
                className="tui-mobile-tab"
              >
                {tab.hotkey && <span className="tui-mobile-tab-key">{tab.hotkey}.</span>}
                <span className="tui-mobile-tab-label">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      <footer
        className={`tui-footer-bar ${hasMobile ? 'tui-footer-bar--has-mobile' : ''} ${className}`.trim()}
      >
        <div className="tui-footer-items">
          {items.map(renderKeyButton)}

          {hasActions && (
            <>
              <span className="tui-footer-sep" aria-hidden="true">|</span>
              <span className="tui-footer-items tui-footer-actions--dim">
                {actions!.map(renderKeyButton)}
              </span>
            </>
          )}
        </div>

        {right && <div className="tui-footer-items">{right}</div>}
      </footer>
    </>
  );
}
