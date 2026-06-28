// lib/dateUtils.ts
//
// Small helpers for the booking date range. The traveller only picks a
// start date in the UI — the end date is always derived from the tour's
// fixed duration (durationDays), so it's never entered separately.

/**
 * Adds `durationDays - 1` days to the given start date to get the last
 * day of the trip. A 5-day tour starting May 20 ends May 24 (5 days
 * inclusive), not May 25 — hence the "- 1".
 */
export function calculateEndDate(startDate: Date, durationDays: number): Date {
  const end = new Date(startDate);
  end.setDate(end.getDate() + Math.max(0, durationDays - 1));
  return end;
}

const MONTH_LABELS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function formatShort(date: Date): string {
  return `${MONTH_LABELS[date.getMonth()]} ${date.getDate()}`;
}

/**
 * Formats a start date + duration into a display string, e.g.:
 * "May 20 – May 24, 2026"
 */
export function formatDateRange(startDate: Date, durationDays: number): string {
  const endDate = calculateEndDate(startDate, durationDays);
  const year = endDate.getFullYear();
  return `${formatShort(startDate)} – ${formatShort(endDate)}, ${year}`;
}

/**
 * Converts a yyyy-mm-dd input value (from <input type="date">) into a
 * Date object. Returns null for empty/invalid input.
 */
export function parseDateInput(value: string): Date | null {
  if (!value) return null;
  const parsed = new Date(value + 'T00:00:00');
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Today's date formatted as yyyy-mm-dd, for use as the `min` attribute
 * on a date input (prevents picking a date in the past).
 */
export function todayInputValue(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Number of whole days between today and the given date (can be
 * negative if the date is in the past). Used for "3 days to go"
 * style countdowns on the Dashboard's upcoming tour banner.
 */
export function daysUntil(targetDate: Date): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(targetDate);
  target.setHours(0, 0, 0, 0);
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((target.getTime() - today.getTime()) / msPerDay);
}