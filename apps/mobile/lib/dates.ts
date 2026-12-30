/**
 * Locale-independent date formatting for customer screens.
 * Hermes' Intl support varies by platform, so these build the string
 * manually ("28 Dec 2026, 3:05 pm").
 */
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export function formatDate(iso: string): string {
  const date = new Date(iso);
  const month = MONTHS[date.getMonth()] ?? "";
  return `${date.getDate()} ${month} ${date.getFullYear()}`;
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  const hours24 = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const suffix = hours24 >= 12 ? "pm" : "am";
  const hours = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${formatDate(iso)}, ${hours}:${minutes} ${suffix}`;
}
