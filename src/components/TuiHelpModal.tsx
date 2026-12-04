import type { ReactNode } from 'react';
import { TuiButton } from './TuiButton';
import { TuiModal } from './TuiModal';

export interface HelpShortcutItem {
  key: string;
  description: string;
}

export interface TuiHelpModalProps {
  open: boolean;
  title: string;
  closeLabel: string;
  shortcuts: HelpShortcutItem[];
  banner?: ReactNode;
  bannerText?: string;
  className?: string;
  onClose: () => void;
}

/**
 * Standardized F1 / '?' keyboard shortcuts reference modal.
 */
export function TuiHelpModal({
  open,
  title,
  closeLabel,
  shortcuts,
  banner,
  bannerText,
  className,
  onClose,
}: TuiHelpModalProps) {
  return (
    <TuiModal
      open={open}
      title={title}
      hotkey="F1"
      className={className}
      onClose={onClose}
      footerRight={
        <TuiButton variant="ghost" onClick={onClose}>
          {closeLabel}
        </TuiButton>
      }
    >
      {banner && <div style={{ marginBottom: 12 }}>{banner}</div>}
      {!banner && bannerText && (
        <div className="tui-ascii-wrap">
          <pre className="tui-ascii-banner">{bannerText}</pre>
        </div>
      )}
      <div className="tui-help-grid">
        {shortcuts.map((item) => (
          <div key={`${item.key}-${item.description}`} className="tui-help-row">
            <span>{item.description}</span>
            <span className="tui-fkey-badge">{item.key}</span>
          </div>
        ))}
      </div>
    </TuiModal>
  );
}
