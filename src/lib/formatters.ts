/**
 * Formats a number as currency (INR ₹ by default using Indian numbering system)
 */
export function formatCurrency(
  amount: number,
  currency: string = "INR",
  locale: string = "en-IN"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats a date string or Date object to a luxury friendly format
 */
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-IN", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(d);
}

/**
 * Formats precious metal gram weight (e.g., 14.5g / 1.24 Tola)
 */
export function formatGrams(grams: number): string {
  return `${grams.toFixed(2)} g`;
}

/**
 * Formats carat weight e.g. 1.5 -> "1.50 ct"
 */
export function formatCarat(carats: number): string {
  return `${carats.toFixed(2)} ct`;
}

/**
 * Capitalizes string nicely
 */
export function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
