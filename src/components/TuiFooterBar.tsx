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
  right?: ReactNode;
  className?: string;
}

/**
 * Retro function-key footer bar (e.g. F1 Help, F2 Library, etc.).
 */
export function TuiFooterBar({ items, right, className = '' }: TuiFooterBarProps) {
  return (
    <footer className={`tui-footer-bar ${className}`.trim()}>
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
  );
}
