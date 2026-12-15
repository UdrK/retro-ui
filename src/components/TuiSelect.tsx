import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';

export interface TuiSelectOption<T extends string = string> {
  value: T;
  label: string;
}

interface TuiSelectBaseProps<T extends string = string> {
  options: TuiSelectOption<T>[];
  prompt?: string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

export interface TuiSingleSelectProps<T extends string = string>
  extends TuiSelectBaseProps<T> {
  multiple?: false;
  value: T;
  onChange: (value: T) => void;
}

export interface TuiMultiSelectProps<T extends string = string>
  extends TuiSelectBaseProps<T> {
  multiple: true;
  value: T[];
  onChange: (value: T[]) => void;
  /** Label shown when zero items are selected. Defaults to `NONE`. */
  emptyLabel?: string;
}

export type TuiSelectProps<T extends string = string> =
  | TuiSingleSelectProps<T>
  | TuiMultiSelectProps<T>;

/**
 * Retro TUI dropdown selector (single or multi-select) with portal positioning,
 * keyboard navigation, and zero native OS chrome.
 */
export function TuiSelect<T extends string = string>(props: TuiSelectProps<T>) {
  const {
    options,
    prompt,
    disabled = false,
    ariaLabel,
    className = '',
  } = props;
  const [open, setOpen] = useState(false);
  const [menuCoords, setMenuCoords] = useState<{
    top: number;
    left: number;
    minWidth: number;
  }>({ top: 0, left: 0, minWidth: 0 });

  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const updateMenuPosition = useCallback(() => {
    const anchor = rootRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, menuRef.current?.offsetWidth ?? rect.width);
    const menuHeight = menuRef.current?.offsetHeight ?? 180;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const left = Math.max(8, Math.min(rect.left, vw - menuWidth - 8));
    const fitsBelow = rect.bottom + 2 + menuHeight <= vh - 8;
    const top = fitsBelow ? rect.bottom + 2 : Math.max(8, rect.top - menuHeight - 2);
    setMenuCoords({ top, left, minWidth: rect.width });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updateMenuPosition();
  }, [open, updateMenuPosition, options.length]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const inRoot = rootRef.current?.contains(target);
      const inMenu = menuRef.current?.contains(target);
      if (!inRoot && !inMenu) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    window.addEventListener('resize', updateMenuPosition);
    window.addEventListener('scroll', updateMenuPosition, true);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', updateMenuPosition);
      window.removeEventListener('scroll', updateMenuPosition, true);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, updateMenuPosition]);

  const displayLabel = (() => {
    if (props.multiple) {
      if (props.value.length === 0) {
        return props.emptyLabel ?? 'NONE';
      }
      const selectedLabels = props.value.map(
        (v) => options.find((opt) => opt.value === v)?.label ?? v
      );
      if (selectedLabels.length <= 2) {
        return selectedLabels.join(', ');
      }
      return `${selectedLabels.length} SELECTED`;
    }
    const selected = options.find((opt) => opt.value === props.value) ?? options[0];
    return selected?.label ?? '';
  })();

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (disabled || options.length === 0) return;

    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault();
        setOpen(false);
      }
      return;
    }

    if (!props.multiple && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      const idx = options.findIndex((opt) => opt.value === props.value);
      const delta = event.key === 'ArrowDown' ? 1 : -1;
      const nextIdx = (idx + delta + options.length) % options.length;
      props.onChange(options[nextIdx].value);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen((prev) => !prev);
    }
  }

  function toggleMultiOption(optValue: T) {
    if (!props.multiple) return;
    const exists = props.value.includes(optValue);
    const next = exists
      ? props.value.filter((v) => v !== optValue)
      : [...props.value, optValue];
    props.onChange(next);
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
        <span className="tui-select-value">{displayLabel}</span>
        <span className="tui-select-caret" aria-hidden="true">
          [{open ? '▲' : '▼'}]
        </span>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            id={listboxId}
            role="listbox"
            aria-multiselectable={props.multiple ? 'true' : undefined}
            className="tui-select-menu"
            style={{
              position: 'fixed',
              top: menuCoords.top,
              left: menuCoords.left,
              minWidth: menuCoords.minWidth,
              maxHeight: 240,
              overflowY: 'auto',
              zIndex: 1000,
            }}
          >
            {props.multiple && (
              <button
                type="button"
                role="option"
                aria-selected={props.value.length === 0}
                data-active={props.value.length === 0 ? 'true' : 'false'}
                className="tui-select-option"
                onClick={() => props.onChange([])}
              >
                <span className="tui-select-arrow" aria-hidden="true">
                  {props.value.length === 0 ? '●' : '○'}
                </span>
                <span>{props.emptyLabel ?? 'NONE'}</span>
              </button>
            )}
            {options.map((opt) => {
              const active = props.multiple
                ? props.value.includes(opt.value)
                : opt.value === props.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={active}
                  data-active={active ? 'true' : 'false'}
                  className="tui-select-option"
                  onClick={() => {
                    if (props.multiple) {
                      toggleMultiOption(opt.value);
                    } else {
                      props.onChange(opt.value);
                      setOpen(false);
                    }
                  }}
                >
                  <span className="tui-select-arrow" aria-hidden="true">
                    {props.multiple ? (active ? '■' : '□') : active ? '>' : ' '}
                  </span>
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>,
          document.body
        )}
    </div>
  );
}
