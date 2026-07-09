/**
 * Formatting helpers (currency, numbers, dates) — locale-aware for India.
 */

const INR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const INR_PAISE = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const NUMBER = new Intl.NumberFormat("en-IN");

/** Format a whole-rupee amount, e.g. 1500 → "₹1,500". */
export function formatCurrency(amount: number): string {
  return INR.format(amount);
}

/** Format a rupee amount with paise, e.g. 1500.5 → "₹1,500.50". */
export function formatCurrencyPrecise(amount: number): string {
  return INR_PAISE.format(amount);
}

/** Format a number with Indian digit grouping, e.g. 100000 → "1,00,000". */
export function formatNumber(value: number): string {
  return NUMBER.format(value);
}

/** Format an ISO date string as "9 Jul 2026". */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

/** Clamp a number into an inclusive range. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
