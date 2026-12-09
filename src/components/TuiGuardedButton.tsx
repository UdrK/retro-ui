import { useEffect, useState, type ReactNode } from 'react';

export type TuiGuardedButtonVariant = 'cover' | 'split';
export type TuiGuardedButtonTone = 'danger' | 'accent';

export interface TuiGuardedButtonProps {
  children: ReactNode;
  onConfirm: () => void;
  variant?: TuiGuardedButtonVariant;
  tone?: TuiGuardedButtonTone;
  guardLabel?: string;
  armedLabel?: ReactNode;
  safeLabel?: string;
  armButtonLabel?: string;
  autoResetMs?: number;
  disabled?: boolean;
  className?: string;
}

function SlotSwap({
  active,
  first,
  second,
}: {
  active: boolean;
  first: ReactNode;
  second: ReactNode;
}) {
  return (
    <span className="tui-guard-slot">
      <span className={`tui-guard-slot-item ${!active ? 'is-visible' : ''}`.trim()}>
        {first}
      </span>
      <span className={`tui-guard-slot-item ${active ? 'is-visible' : ''}`.trim()}>
        {second}
      </span>
    </span>
  );
}

/**
 * Aviation-style two-step guarded switch: first click lifts the safety guard,
 * second click executes `onConfirm`. Width stays locked across states.
 */
export function TuiGuardedButton({
  children,
  onConfirm,
  variant = 'cover',
  tone = 'danger',
  guardLabel = 'GUARD',
  armedLabel,
  safeLabel = 'SAFE',
  armButtonLabel = 'ARMED',
  autoResetMs = 4000,
  disabled = false,
  className = '',
}: TuiGuardedButtonProps) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!armed || autoResetMs <= 0) return;
    const timer = window.setTimeout(() => setArmed(false), autoResetMs);
    return () => window.clearTimeout(timer);
  }, [armed, autoResetMs]);

  useEffect(() => {
    if (disabled) setArmed(false);
  }, [disabled]);

  const handleArm = () => {
    if (disabled) return;
    setArmed(true);
  };

  const handleDisarm = () => {
    setArmed(false);
  };

  const handleExecute = () => {
    if (disabled || !armed) return;
    setArmed(false);
    onConfirm();
  };

  if (variant === 'split') {
    return (
      <div
        className={`tui-guard tui-guard--split tui-guard--${tone} ${
          armed ? 'is-armed' : ''
        } ${className}`.trim()}
      >
        <button
          type="button"
          className="tui-guard-pin"
          disabled={disabled}
          aria-pressed={armed}
          onClick={armed ? handleDisarm : handleArm}
        >
          <span className="tui-guard-pin-dot" aria-hidden="true" />
          <SlotSwap active={armed} first={safeLabel} second={armButtonLabel} />
        </button>
        <button
          type="button"
          className="tui-guard-trigger"
          disabled={disabled || !armed}
          onClick={handleExecute}
        >
          <SlotSwap active={armed} first={children} second={armedLabel ?? children} />
        </button>
      </div>
    );
  }

  // Default: 'cover' (flip-up hinged safety cover)
  return (
    <div
      className={`tui-guard tui-guard--cover tui-guard--${tone} ${
        armed ? 'is-armed' : ''
      } ${className}`.trim()}
    >
      <button
        type="button"
        className="tui-guard-cap"
        disabled={disabled}
        aria-expanded={armed}
        onClick={armed ? handleDisarm : handleArm}
      >
        <span className="tui-guard-hinge" aria-hidden="true">
          {armed ? '▼' : '▲'}
        </span>
        <SlotSwap
          active={armed}
          first={`${guardLabel}: ${children}`}
          second={`${guardLabel}: OPEN`}
        />
      </button>
      <button
        type="button"
        className="tui-guard-trigger"
        disabled={disabled || !armed}
        onClick={handleExecute}
      >
        <SlotSwap
          active={armed}
          first={`[ ${safeLabel} ]`}
          second={armedLabel ?? children}
        />
      </button>
    </div>
  );
}
