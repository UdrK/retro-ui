import { useEffect, type ReactNode } from 'react';
import { TuiWindow } from './TuiWindow';

export interface TuiModalProps {
  open: boolean;
  title: string;
  badge?: string;
  hotkey?: string;
  onClose: () => void;
  footerLeft?: ReactNode;
  footerRight?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Centered retro modal dialog with Escape key and backdrop click dismissal.
 */
export function TuiModal({
  open,
  title,
  badge,
  hotkey,
  onClose,
  footerLeft,
  footerRight,
  children,
  className = '',
}: TuiModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="tui-modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={`tui-modal-box ${className}`.trim()}>
        <TuiWindow
          title={title}
          badge={badge}
          hotkey={hotkey}
          footerLeft={footerLeft}
          footerRight={footerRight}
        >
          {children}
        </TuiWindow>
      </div>
    </div>
  );
}
