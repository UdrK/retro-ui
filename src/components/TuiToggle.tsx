export interface TuiToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  onLabel?: string;
  offLabel?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * Compact TUI boolean switch (`[ ON | off ]`).
 */
export function TuiToggle({
  checked,
  onChange,
  label,
  onLabel = 'ON',
  offLabel = 'OFF',
  disabled = false,
  className = '',
}: TuiToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`tui-toggle ${checked ? 'is-on' : 'is-off'} ${className}`.trim()}
    >
      {label && <span className="tui-toggle-label">{label}</span>}
      <span className="tui-toggle-track" aria-hidden="true">
        <span>[</span>
        <span className={`tui-toggle-opt ${checked ? 'is-active' : ''}`}>
          {onLabel}
        </span>
        <span className="tui-toggle-sep">|</span>
        <span className={`tui-toggle-opt ${!checked ? 'is-active' : ''}`}>
          {offLabel}
        </span>
        <span>]</span>
      </span>
    </button>
  );
}
