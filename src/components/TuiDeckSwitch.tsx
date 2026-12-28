export type TuiDeckSwitchVariant = 'piano' | 'led';
export type TuiDeckSwitchSize = 'sm' | 'md';

export interface TuiDeckSwitchItem {
  id: string;
  label: string;
  hotkey?: string;
  disabled?: boolean;
}

export interface TuiDeckSwitchProps {
  items: TuiDeckSwitchItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: TuiDeckSwitchVariant;
  size?: TuiDeckSwitchSize;
  ariaLabel?: string;
  className?: string;
}

/**
 * Physical cassette-deck / interlocked mechanical switch strip.
 * Pressing one key latches it down into the socket and releases the previous one.
 */
export function TuiDeckSwitch({
  items,
  value,
  onChange,
  variant = 'piano',
  size = 'md',
  ariaLabel,
  className = '',
}: TuiDeckSwitchProps) {
  return (
    <div
      className={`tui-deck tui-deck--${variant} tui-deck--${size} ${className}`.trim()}
      role="radiogroup"
      aria-label={ariaLabel}
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={item.disabled}
            data-active={active ? 'true' : 'false'}
            onClick={() => onChange(item.id)}
            className="tui-deck-btn"
          >
            {variant === 'led' && <span className="tui-deck-led" aria-hidden="true" />}
            <span className="tui-deck-content">
              {variant === 'piano' && (
                <span className="tui-deck-dot" aria-hidden="true">
                  {active ? '●' : '○'}
                </span>
              )}
              {item.hotkey && <span className="tui-deck-key">{item.hotkey}</span>}
              <span className="tui-deck-label">{item.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
