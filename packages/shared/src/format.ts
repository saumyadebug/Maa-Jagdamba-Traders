import { CURRENCY, CURRENCY_SYMBOL, LOCALE, TIME_ZONE } from "./constants";

/**
 * Formats a money value in Indian rupees with Indian digit grouping, e.g. 123456.5 -> "₹1,23,456.50".
 * Money is stored as Decimal/string in the database; this helper only formats it for display.
 */
export function formatInr(value: string | number, fractionDigits = 2): string {
  const amount = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(amount)) {
    throw new RangeError(`Cannot format invalid money value: ${String(value)}`);
  }

  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: CURRENCY,
    currencyDisplay: "symbol",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
    .format(amount)
    .replace(CURRENCY, CURRENCY_SYMBOL)
    .replace(/\u00a0/g, " ");
}

/** Formats a date in India Standard Time (Asia/Kolkata), e.g. "26 Dec 2026". */
export function formatIstDate(value: Date | string): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new RangeError(`Cannot format invalid date: ${String(value)}`);
  }

  return new Intl.DateTimeFormat(LOCALE, {
    timeZone: TIME_ZONE,
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}
