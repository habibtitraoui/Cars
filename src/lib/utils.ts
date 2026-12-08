/**
 * Join class names, dropping falsy values — a dependency-free `cn()`.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Prices always render with Western digits in every locale so the
 * editorial look stays consistent across ar / fr / en.
 */
export function formatPrice(usd: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(usd);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

/** "3.2" always displays with one decimal, in every language. */
export function formatDecimal(value: number): string {
  return value.toFixed(1);
}
