import { useEffect, useState, type ReactNode } from 'react';

export type TuiGuardedButtonVariant =
  | 'cover'
  | 'hazard'
  | 'bolt';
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
  armed?: boolean;
  onArmedChange?: (armed: boolean) => void;
  allowManualArm?: boolean;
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
  armed: armedProp,
  onArmedChange,
  allowManualArm = true,
  disabled = false,
  className = '',
}: TuiGuardedButtonProps) {
  const isControlled = armedProp !== undefined;
  const [internalArmed, setInternalArmed] = useState(false);
  const armed = isControlled ? armedProp : internalArmed;

  const setArmed = (next: boolean) => {
    if (!isControlled) {
      setInternalArmed(next);
    }
    onArmedChange?.(next);
  };

  useEffect(() => {
    if (!armed || autoResetMs <= 0) return;
    if (isControlled && !onArmedChange) return;
    const timer = window.setTimeout(() => setArmed(false), autoResetMs);
    return () => window.clearTimeout(timer);
  }, [armed, autoResetMs, isControlled, onArmedChange]);

  useEffect(() => {
    if (disabled && !isControlled) setInternalArmed(false);
  }, [disabled, isControlled]);

  const handleArm = () => {
    if (disabled || !allowManualArm) return;
    setArmed(true);
  };

  const handleDisarm = () => {
    if (disabled) return;
    setArmed(false);
  };

  const handleExecute = () => {
    if (disabled || !armed) return;
    setArmed(false);
    onConfirm();
  };

  const guardDisabled =
    disabled || (!armed && !allowManualArm) || (armed && isControlled && !onArmedChange);

  if (variant === 'hazard') {
    return (
      <div
        className={`tui-guard tui-guard--hazard tui-guard--${tone} ${
          armed ? 'is-armed' : ''
        } ${className}`.trim()}
      >
        <span className="tui-guard-hazard-well" aria-hidden="true">
          {safeLabel}
        </span>
        <button
          type="button"
          className="tui-guard-trigger tui-guard-hazard-trigger"
          disabled={disabled || !armed}
          aria-label={typeof children === 'string' ? `Confirm ${children}` : 'Confirm action'}
          onClick={handleExecute}
        >
          <span className="tui-guard-slot">
            <span className="tui-guard-slot-item is-visible">
              <span className="tui-guard-hazard-content">
                <span>{armedLabel ?? children}</span>
                <span className="tui-guard-pin-dot" aria-hidden="true" />
              </span>
            </span>
            <span className="tui-guard-slot-item" aria-hidden="true">
              <span className="tui-guard-hazard-content">
                <span>{children}</span>
                <span className="tui-guard-pin-dot" />
              </span>
            </span>
            <span className="tui-guard-slot-item" aria-hidden="true">
              {safeLabel}
            </span>
            <span className="tui-guard-slot-item" aria-hidden="true">
              {armButtonLabel}
            </span>
          </span>
        </button>
        <button
          type="button"
          className="tui-guard-hazard-slider"
          disabled={guardDisabled}
          aria-pressed={armed}
          onClick={armed ? handleDisarm : handleArm}
        >
          <span className="tui-guard-hazard-label tui-guard-hazard-label--safe">
            <span>{children}</span>
            <span className="tui-guard-pin-dot" aria-hidden="true" />
          </span>
          <span className="tui-guard-hazard-label tui-guard-hazard-label--armed">
            {armButtonLabel}
          </span>
        </button>
      </div>
    );
  }

  if (variant === 'bolt') {
    return (
      <div
        className={`tui-guard tui-guard--bolt tui-guard--${tone} ${
          armed ? 'is-armed' : ''
        } ${className}`.trim()}
      >
        <button
          type="button"
          className="tui-guard-bolt-handle"
          disabled={guardDisabled}
          aria-pressed={armed}
          aria-label={armed ? `Lock ${safeLabel}` : `Unlock ${armButtonLabel}`}
          onClick={armed ? handleDisarm : handleArm}
        >
          <span className="tui-guard-bolt-grip" aria-hidden="true" />
          <span className="tui-guard-bolt-pin" aria-hidden="true" />
        </button>
        <button
          type="button"
          className="tui-guard-trigger tui-guard-bolt-trigger"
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
        disabled={guardDisabled}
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
      <div className="tui-guard-cover-stage">
        <button
          type="button"
          className="tui-guard-trigger tui-guard-cover-trigger"
          disabled={disabled || !armed}
          onClick={handleExecute}
        >
          <SlotSwap
            active={armed}
            first={children}
            second={armedLabel ?? children}
          />
        </button>
        <span className="tui-guard-cover-film" aria-hidden="true" />
      </div>
    </div>
  );
}
