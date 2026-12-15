import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type WheelEvent,
} from 'react';
import { createPortal } from 'react-dom';

export interface TuiTimePickerProps {
  /** Selected time in `HH:MM` 24-hour format. */
  value: string;
  /** Called when the user selects or commits a valid `HH:MM` time. */
  onChange: (value: string) => void;
  /** Optional prefix prompt (e.g. `TIME:` or `>`). */
  prompt?: string;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

const TIME_RE = /^([01]\d|2[0-3]):([0-5]\d)$/;

function parseTime(value: string): { hour: number; minute: number } {
  const m = TIME_RE.exec(value.trim());
  if (!m) return { hour: 9, minute: 0 };
  return { hour: Number(m[1]), minute: Number(m[2]) };
}

function formatTime(hour: number, minute: number): string {
  const h = ((hour % 24) + 24) % 24;
  const min = ((minute % 60) + 60) % 60;
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

function getLocalNowTime(): string {
  const now = new Date();
  return formatTime(now.getHours(), now.getMinutes());
}

/**
 * Retro TUI 24h time picker (`HH:MM`) with BIOS segmented keyboard stepping
 * and a rolling dual-drum popover.
 */
export function TuiTimePicker({
  value,
  onChange,
  prompt,
  disabled = false,
  ariaLabel = 'Time picker',
  className = '',
}: TuiTimePickerProps) {
  const { hour, minute } = parseTime(value);
  const [open, setOpen] = useState(false);
  const [popoverCoords, setPopoverCoords] = useState<{ top: number; left: number }>({
    top: 0,
    left: 0,
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const popoverId = useId();

  const updatePopoverPosition = useCallback(() => {
    const anchor = rootRef.current;
    if (!anchor) return;
    const rect = anchor.getBoundingClientRect();
    const popWidth = popoverRef.current?.offsetWidth ?? 160;
    const popHeight = popoverRef.current?.offsetHeight ?? 260;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const left = Math.max(8, Math.min(rect.left, vw - popWidth - 8));
    const fitsBelow = rect.bottom + 4 + popHeight <= vh - 8;
    const top = fitsBelow ? rect.bottom + 4 : Math.max(8, rect.top - popHeight - 4);
    setPopoverCoords({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePopoverPosition();
  }, [open, updatePopoverPosition]);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      const target = event.target as Node;
      const inRoot = rootRef.current?.contains(target);
      const inPopover = popoverRef.current?.contains(target);
      if (!inRoot && !inPopover) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    window.addEventListener('resize', updatePopoverPosition);
    window.addEventListener('scroll', updatePopoverPosition, true);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', updatePopoverPosition);
      window.removeEventListener('scroll', updatePopoverPosition, true);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, updatePopoverPosition]);

  function handleSegmentKey(seg: 'hour' | 'minute', e: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const delta = e.key === 'ArrowUp' ? 1 : -1;
      if (seg === 'hour') {
        onChange(formatTime(hour + delta, minute));
      } else {
        onChange(formatTime(hour, minute + delta));
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setOpen((prev) => !prev);
    }
  }

  function handleDrumWheel(seg: 'hour' | 'minute', e: WheelEvent<HTMLDivElement>) {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 1 : -1;
    if (seg === 'hour') {
      onChange(formatTime(hour + delta, minute));
    } else {
      onChange(formatTime(hour, minute + delta));
    }
  }

  const drumHours = Array.from({ length: 7 }, (_, i) => ((hour - 3 + i) % 24 + 24) % 24);
  const drumMinutes = Array.from({ length: 7 }, (_, i) => ((minute - 3 + i) % 60 + 60) % 60);

  return (
    <div ref={rootRef} className={`tui-tp-root ${className}`.trim()}>
      <div
        className="tui-tp-bar"
        data-open={open ? 'true' : 'false'}
        data-disabled={disabled ? 'true' : 'false'}
        role="group"
        aria-label={ariaLabel}
      >
        {prompt && <span className="tui-input-prompt tui-tp-prompt">{prompt}</span>}

        <div className="tui-tp-segments">
          <button
            type="button"
            disabled={disabled}
            className="tui-tp-seg"
            aria-label="Hour"
            title="Hour (Up/Down arrows)"
            onClick={() => setOpen((prev) => !prev)}
            onKeyDown={(e) => handleSegmentKey('hour', e)}
          >
            {String(hour).padStart(2, '0')}
          </button>
          <span className="tui-tp-sep" aria-hidden="true">
            :
          </span>
          <button
            type="button"
            disabled={disabled}
            className="tui-tp-seg"
            aria-label="Minute"
            title="Minute (Up/Down arrows)"
            onClick={() => setOpen((prev) => !prev)}
            onKeyDown={(e) => handleSegmentKey('minute', e)}
          >
            {String(minute).padStart(2, '0')}
          </button>
        </div>

        <button
          type="button"
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={popoverId}
          aria-label="Toggle time picker"
          className="tui-tp-toggle"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? '▲' : '▼'}
        </button>
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role="dialog"
            aria-label={ariaLabel}
            className="tui-tp-popover"
            style={{
              position: 'fixed',
              top: popoverCoords.top,
              left: popoverCoords.left,
              zIndex: 1000,
            }}
          >
            <div className="tui-tp-drum-layout">
              <div
                className="tui-tp-drum-col"
                onWheel={(e) => handleDrumWheel('hour', e)}
              >
                <div className="tui-tp-col-head">HR</div>
                <button
                  type="button"
                  className="tui-tp-arrow-btn"
                  onClick={() => onChange(formatTime(hour - 1, minute))}
                >
                  ▲
                </button>
                {drumHours.map((h) => (
                  <button
                    key={h}
                    type="button"
                    data-active={h === hour ? 'true' : 'false'}
                    className="tui-tp-drum-cell"
                    onClick={() => onChange(formatTime(h, minute))}
                  >
                    {String(h).padStart(2, '0')}
                  </button>
                ))}
                <button
                  type="button"
                  className="tui-tp-arrow-btn"
                  onClick={() => onChange(formatTime(hour + 1, minute))}
                >
                  ▼
                </button>
              </div>

              <div className="tui-tp-drum-colon" aria-hidden="true">
                :
              </div>

              <div
                className="tui-tp-drum-col"
                onWheel={(e) => handleDrumWheel('minute', e)}
              >
                <div className="tui-tp-col-head">MIN</div>
                <button
                  type="button"
                  className="tui-tp-arrow-btn"
                  onClick={() => onChange(formatTime(hour, minute - 1))}
                >
                  ▲
                </button>
                {drumMinutes.map((m) => (
                  <button
                    key={m}
                    type="button"
                    data-active={m === minute ? 'true' : 'false'}
                    className="tui-tp-drum-cell"
                    onClick={() => onChange(formatTime(hour, m))}
                  >
                    {String(m).padStart(2, '0')}
                  </button>
                ))}
                <button
                  type="button"
                  className="tui-tp-arrow-btn"
                  onClick={() => onChange(formatTime(hour, minute + 1))}
                >
                  ▼
                </button>
              </div>
            </div>

            <div className="tui-tp-footer">
              <button
                type="button"
                className="tui-tp-grid-btn"
                onClick={() => onChange(getLocalNowTime())}
              >
                NOW
              </button>
              <button
                type="button"
                data-active="true"
                className="tui-tp-grid-btn"
                onClick={() => setOpen(false)}
              >
                OK
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
