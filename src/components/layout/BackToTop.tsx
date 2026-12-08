'use client';

import {useTranslations} from 'next-intl';
import {scrollToTop} from '@/lib/scroll';

export function BackToTop() {
  const t = useTranslations('Footer');

  return (
    <button
      type="button"
      onClick={() => scrollToTop()}
      className="group inline-flex items-center gap-2.5 text-[0.68rem] font-medium tracking-[0.2em] text-ivory-faint uppercase transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="h-3.5 w-3.5 transition-transform duration-500 ease-luxe group-hover:-translate-y-1"
      >
        <path
          d="M12 20V5m0 0-6 6m6-6 6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {t('backToTop')}
    </button>
  );
}
