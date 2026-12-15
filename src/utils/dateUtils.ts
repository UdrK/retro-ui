export interface CalendarCell {
  iso: string;
  day: number;
  inMonth: boolean;
  isToday: boolean;
  isDisabled: boolean;
}

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

export const MONTH_NAMES_SHORT = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
] as const;

export const WEEKDAY_NAMES_MON = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'] as const;
export const WEEKDAY_NAMES_SUN = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'] as const;

/**
 * Formats a local Date as `YYYY-MM-DD`.
 */
export function formatLocalIsoDate(date: Date = new Date()): string {
  const y = String(date.getFullYear()).padStart(4, '0');
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parses a strict `YYYY-MM-DD` string into `{ year, month, day }` (1-based month),
 * returning `null` if invalid or out of calendar range (e.g. `2026-02-30`).
 */
export function parseIsoDate(iso: string): { year: number; month: number; day: number } | null {
  const match = ISO_DATE_RE.exec(iso.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const probe = new Date(Date.UTC(year, month - 1, day));
  if (
    probe.getUTCFullYear() !== year ||
    probe.getUTCMonth() !== month - 1 ||
    probe.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

/**
 * Shifts an ISO `YYYY-MM-DD` date by `deltaDays` without local timezone drift.
 */
export function shiftIsoDate(iso: string, deltaDays: number): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return iso;
  const dt = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day + deltaDays));
  return toIsoDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
}

/**
 * Shifts `{ year, month }` by `deltaMonths` (clamping year to 1900..2199).
 */
export function shiftYearMonth(
  year: number,
  month: number,
  deltaMonths: number
): { year: number; month: number } {
  const total = year * 12 + (month - 1) + deltaMonths;
  const nextYear = Math.min(2199, Math.max(1900, Math.floor(total / 12)));
  const nextMonth = ((total % 12) + 12) % 12 + 1;
  return { year: nextYear, month: nextMonth };
}

export function isDateDisabled(iso: string, min?: string, max?: string): boolean {
  if (min && iso < min) return true;
  if (max && iso > max) return true;
  return false;
}

export function clampIsoDate(iso: string, min?: string, max?: string): string {
  if (min && iso < min) return min;
  if (max && iso > max) return max;
  return iso;
}

/**
 * Computes ISO-8601 week number (1..53) for an ISO `YYYY-MM-DD` date.
 */
export function getIsoWeekNumber(iso: string): number {
  const parsed = parseIsoDate(iso);
  if (!parsed) return 1;
  const dt = new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day));
  const dayNum = dt.getUTCDay() || 7;
  dt.setUTCDate(dt.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
  return Math.ceil(((dt.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
}

/**
 * Builds a 42-cell (6 weeks × 7 days) calendar matrix for the given month.
 */
export function buildMonthGrid(
  year: number,
  month: number,
  options: {
    weekStartsOn?: 0 | 1;
    todayIso?: string;
    min?: string;
    max?: string;
  } = {}
): CalendarCell[] {
  const weekStartsOn = options.weekStartsOn ?? 1;
  const todayIso = options.todayIso ?? formatLocalIsoDate();
  const firstDow = new Date(Date.UTC(year, month - 1, 1)).getUTCDay(); // 0=Sun..6=Sat
  const leadingDays = (firstDow - weekStartsOn + 7) % 7;

  const prev = shiftYearMonth(year, month, -1);
  const prevTotal = daysInMonth(prev.year, prev.month);
  const currTotal = daysInMonth(year, month);
  const next = shiftYearMonth(year, month, 1);

  const cells: CalendarCell[] = [];

  for (let i = leadingDays - 1; i >= 0; i--) {
    const day = prevTotal - i;
    const iso = toIsoDate(prev.year, prev.month, day);
    cells.push({
      iso,
      day,
      inMonth: false,
      isToday: iso === todayIso,
      isDisabled: isDateDisabled(iso, options.min, options.max),
    });
  }

  for (let day = 1; day <= currTotal; day++) {
    const iso = toIsoDate(year, month, day);
    cells.push({
      iso,
      day,
      inMonth: true,
      isToday: iso === todayIso,
      isDisabled: isDateDisabled(iso, options.min, options.max),
    });
  }

  const remaining = 42 - cells.length;
  for (let day = 1; day <= remaining; day++) {
    const iso = toIsoDate(next.year, next.month, day);
    cells.push({
      iso,
      day,
      inMonth: false,
      isToday: iso === todayIso,
      isDisabled: isDateDisabled(iso, options.min, options.max),
    });
  }

  return cells;
}
