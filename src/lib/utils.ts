import {clsx, type ClassValue} from 'clsx';
import {twMerge} from 'tailwind-merge';

/**
 * Join class names — clsx for conditionals, tailwind-merge so registry
 * components and OBSIDIAN utilities resolve conflicts in class order.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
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
