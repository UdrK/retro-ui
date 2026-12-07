import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

export interface TuiSelectOption<T extends string = string> {
  value: T;
  label: string;
}

export interface TuiSelectProps<T extends string = string> {
  options: TuiSelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  prompt?: string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Retro TUI dropdown selector with keyboard navigation and zero native OS chrome.
 */
export function TuiSelect<T extends string = string>({
  options,
  value,
  onChange,
  prompt,
  disabled = false,
  ariaLabel,
  className = '',
}: TuiSelectProps<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled || options.length === 0) return;

    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault();
        setOpen(false);
      }
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const idx = options.findIndex((opt) => opt.value === value);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const nextIdx = (idx + delta + options.length) % options.length;
      onChange(options[nextIdx].value);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((prev) => !prev);
    }
  }

  return (
    <div
      ref={rootRef}
      className={`tui-select-root ${className}`.trim()}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        data-open={open ? 'true' : 'false'}
        className="tui-select-trigger"
        onClick={() => setOpen((prev) => !prev)}
      >
        {prompt && <span className="tui-input-prompt">{prompt}</span>}
        <span className="tui-select-value">{selected?.label ?? ''}</span>
        <span className="tui-select-caret" aria-hidden="true">
          [{open ? '▲' : '▼'}]
        </span>
      </button>

      {open && (
        <div
          id={listboxId}
          role="listbox"
          className="tui-select-menu"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={active}
                data-active={active ? 'true' : 'false'}
                className="tui-select-option"
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <span className="tui-select-arrow" aria-hidden="true">
                  {active ? '►' : ' '}
                </span>
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
