import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ar', 'fr', 'en'],
  defaultLocale: 'ar',
  // Every language lives behind an explicit prefix so hreflang
  // alternates are unambiguous and switching never loses a page.
  localePrefix: 'always'
});

export type Locale = (typeof routing.locales)[number];

export const localeNames: Record<Locale, string> = {
  ar: 'العربية',
  fr: 'Français',
  en: 'English'
};

export const localeDirections: Record<Locale, 'rtl' | 'ltr'> = {
  ar: 'rtl',
  fr: 'ltr',
  en: 'ltr'
};
