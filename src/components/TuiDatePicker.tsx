import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { createPortal } from 'react-dom';
import {
  MONTH_NAMES_SHORT,
  WEEKDAY_NAMES_MON,
  WEEKDAY_NAMES_SUN,
  buildMonthGrid,
  clampIsoDate,
  daysInMonth,
  formatLocalIsoDate,
  getIsoWeekNumber,
  isDateDisabled,
  parseIsoDate,
  shiftIsoDate,
  shiftYearMonth,
  toIsoDate,
  type CalendarCell,
} from '../utils/dateUtils';

export interface TuiDatePickerProps {
  /** Selected date in `YYYY-MM-DD` format. */
  value: string;
  /** Called when the user selects or commits a valid `YYYY-MM-DD` date. */
  onChange: (value: string) => void;
  /** Optional prefix prompt (e.g. `DATE:` or `>`). */
  prompt?: string;
  /** Minimum selectable date (`YYYY-MM-DD`). */
  min?: string;
  /** Maximum selectable date (`YYYY-MM-DD`). */
  max?: string;
  /** Override "today" highlight (`YYYY-MM-DD`). Defaults to local today. */
  today?: string;
  /** First day of week: `1` (Monday, default) or `0` (Sunday). */
  weekStartsOn?: 0 | 1;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

type BiosSegment = 'year' | 'month' | 'day';

/**
 * BIOS/DOS-style segmented retro date picker (`YYYY-MM-DD`) with `ArrowUp`/`ArrowDown`
 * segment stepping, day steppers (`<`/`>`), and a split Year/Month + ISO-week calendar popover.
 */
export function TuiDatePicker({
  value,
  onChange,
  prompt,
  min,
  max,
  today,
  weekStartsOn = 1,
  disabled = false,
  ariaLabel = 'Date picker',
  className = '',
}: TuiDatePickerProps) {
  const todayIso = today ?? formatLocalIsoDate();
  const parsedValue =
    parseIsoDate(value) ?? parseIsoDate(todayIso) ?? { year: 2026, month: 1, day: 1 };

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(parsedValue.year);
  const [viewMonth, setViewMonth] = useState(parsedValue.month);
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
    const popWidth = 396;
    const popHeight = popoverRef.current?.offsetHeight ?? 240;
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
  }, [open, updatePopoverPosition, viewYear, viewMonth]);

  useEffect(() => {
    if (!open) return;
    const target = parseIsoDate(value) ?? parseIsoDate(todayIso);
    if (target) {
      setViewYear(target.year);
      setViewMonth(target.month);
    }
  }, [open, value, todayIso]);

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

  const weekdays = weekStartsOn === 1 ? WEEKDAY_NAMES_MON : WEEKDAY_NAMES_SUN;
  const cells = useMemo(
    () => buildMonthGrid(viewYear, viewMonth, { weekStartsOn, todayIso, min, max }),
    [viewYear, viewMonth, weekStartsOn, todayIso, min, max]
  );

  const weeks = useMemo(() => {
    const rows: { weekNum: number; cells: CalendarCell[] }[] = [];
    for (let i = 0; i < cells.length; i += 7) {
      const slice = cells.slice(i, i + 7);
      rows.push({
        weekNum: getIsoWeekNumber(slice[0].iso),
        cells: slice,
      });
    }
    return rows;
  }, [cells]);

  function commitDate(nextIso: string, closePopover = true) {
    const clamped = clampIsoDate(nextIso, min, max);
    if (isDateDisabled(clamped, min, max)) return;
    onChange(clamped);
    if (closePopover) setOpen(false);
  }

  function stepYear(delta: number) {
    const next = shiftYearMonth(viewYear, viewMonth, delta * 12);
    setViewYear(next.year);
    setViewMonth(next.month);
  }

  function stepSegment(segment: BiosSegment, delta: number) {
    if (disabled) return;
    let { year, month, day } = parsedValue;
    if (segment === 'year') {
      year = Math.min(2199, Math.max(1900, year + delta));
    } else if (segment === 'month') {
      const shifted = shiftYearMonth(year, month, delta);
      year = shifted.year;
      month = shifted.month;
    } else {
      commitDate(shiftIsoDate(toIsoDate(year, month, day), delta), false);
      return;
    }
    const clampedDay = Math.min(day, daysInMonth(year, month));
    commitDate(toIsoDate(year, month, clampedDay), false);
  }

  function handleSegmentKey(segment: BiosSegment, event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      stepSegment(segment, 1);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      stepSegment(segment, -1);
    }
  }

  function renderDayCell(cell: CalendarCell) {
    const isSelected = cell.iso === value;
    return (
      <button
        key={cell.iso}
        type="button"
        disabled={cell.isDisabled}
        data-selected={isSelected ? 'true' : 'false'}
        data-today={cell.isToday ? 'true' : 'false'}
        data-outside={!cell.inMonth ? 'true' : 'false'}
        className="tui-cal-day"
        onClick={() => commitDate(cell.iso, true)}
        aria-label={cell.iso}
        aria-pressed={isSelected}
      >
        {String(cell.day).padStart(2, '0')}
      </button>
    );
  }

  const todayDisabled = isDateDisabled(todayIso, min, max);

  return (
    <div ref={rootRef} className={`tui-cal-root ${className}`.trim()}>
      <div
        className="tui-cal-bios-bar"
        data-open={open ? 'true' : 'false'}
        data-disabled={disabled ? 'true' : 'false'}
        role="group"
        aria-label={ariaLabel}
      >
        {prompt && <span className="tui-input-prompt tui-cal-bios-prompt">{prompt}</span>}
        <button
          type="button"
          disabled={disabled}
          className="tui-cal-bios-step"
          onClick={() => commitDate(shiftIsoDate(value, -1), false)}
          aria-label="Previous day"
          title="Previous day"
        >
          &lt;
        </button>
        <div className="tui-cal-bios-segments">
          <button
            type="button"
            disabled={disabled}
            className="tui-cal-bios-seg"
            onKeyDown={(e) => handleSegmentKey('year', e)}
            onClick={() => setOpen((prev) => !prev)}
            title="Year (Up/Down arrows)"
          >
            {String(parsedValue.year).padStart(4, '0')}
          </button>
          <span className="tui-cal-bios-sep">-</span>
          <button
            type="button"
            disabled={disabled}
            className="tui-cal-bios-seg"
            onKeyDown={(e) => handleSegmentKey('month', e)}
            onClick={() => setOpen((prev) => !prev)}
            title="Month (Up/Down arrows)"
          >
            {String(parsedValue.month).padStart(2, '0')}
          </button>
          <span className="tui-cal-bios-sep">-</span>
          <button
            type="button"
            disabled={disabled}
            className="tui-cal-bios-seg"
            onKeyDown={(e) => handleSegmentKey('day', e)}
            onClick={() => setOpen((prev) => !prev)}
            title="Day (Up/Down arrows)"
          >
            {String(parsedValue.day).padStart(2, '0')}
          </button>
        </div>
        <button
          type="button"
          disabled={disabled}
          className="tui-cal-bios-toggle"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls={popoverId}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle calendar"
        >
          {open ? '▲' : '▼'}
        </button>
        <button
          type="button"
          disabled={disabled}
          className="tui-cal-bios-step"
          onClick={() => commitDate(shiftIsoDate(value, 1), false)}
          aria-label="Next day"
          title="Next day"
        >
          &gt;
        </button>
      </div>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={popoverRef}
            id={popoverId}
            role="dialog"
            aria-label="Calendar"
            style={{ top: popoverCoords.top, left: popoverCoords.left }}
            className="tui-cal-popover tui-cal-popover--bios"
          >
            <div className="tui-cal-bios-split">
              <div className="tui-cal-bios-rail">
                <div className="tui-cal-year-row">
                  <button
                    type="button"
                    className="tui-cal-nav-btn"
                    onClick={() => stepYear(-1)}
                    aria-label="Previous year"
                  >
                    -
                  </button>
                  <span className="tui-cal-year-label">{viewYear}</span>
                  <button
                    type="button"
                    className="tui-cal-nav-btn"
                    onClick={() => stepYear(1)}
                    aria-label="Next year"
                  >
                    +
                  </button>
                </div>
                <div className="tui-cal-month-matrix">
                  {MONTH_NAMES_SHORT.map((label, idx) => {
                    const m = idx + 1;
                    const active = m === viewMonth;
                    return (
                      <button
                        key={label}
                        type="button"
                        data-active={active ? 'true' : 'false'}
                        className="tui-cal-month-btn"
                        onClick={() => setViewMonth(m)}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
                <div className="tui-cal-bios-rail-foot">
                  <button
                    type="button"
                    disabled={todayDisabled}
                    className="tui-cal-foot-btn"
                    onClick={() => commitDate(todayIso, true)}
                  >
                    [TODAY]
                  </button>
                </div>
              </div>

              <div className="tui-cal-bios-main">
                <div className="tui-cal-bios-wk-head">
                  <span className="tui-cal-wk-col">WK</span>
                  {weekdays.map((wd) => (
                    <span key={wd} className="tui-cal-wd">
                      {wd}
                    </span>
                  ))}
                </div>
                <div className="tui-cal-bios-wk-body">
                  {weeks.map((row) => (
                    <div key={row.cells[0].iso} className="tui-cal-bios-wk-row">
                      <span className="tui-cal-wk-num">
                        W{String(row.weekNum).padStart(2, '0')}
                      </span>
                      {row.cells.map(renderDayCell)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
