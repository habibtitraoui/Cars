'use client';

import {useTranslations} from 'next-intl';
import {useMemo, useRef, useState} from 'react';
import type {Vehicle, VehicleCategory} from '@/data/types';
import {VehicleCard} from '@/components/vehicles/VehicleCard';
import {Button} from '@/components/ui/Button';
import {cn} from '@/lib/utils';

type CategoryFilter = 'all' | VehicleCategory;
type SortKey = 'featured' | 'priceAsc' | 'priceDesc' | 'powerDesc' | 'newest';

const CATEGORIES: CategoryFilter[] = [
  'all',
  'gt',
  'sports',
  'sedan',
  'suv',
  'convertible',
  'electric',
  'hypercar'
];

const SORTS: SortKey[] = ['featured', 'priceAsc', 'priceDesc', 'powerDesc', 'newest'];

/**
 * Searchable, filterable, sortable inventory — all state is local and
 * instant; the page itself stays fully server-rendered.
 */
export function InventoryBrowser({vehicles, initialQuery = ''}: {vehicles: Vehicle[]; initialQuery?: string}) {
  const t = useTranslations('Inventory');
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [sort, setSort] = useState<SortKey>('featured');
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = vehicles.filter((vehicle) => {
      if (category !== 'all' && vehicle.category !== category) return false;
      if (!q) return true;
      const haystack = [
        vehicle.marque,
        vehicle.model,
        t(`filters.${vehicle.category}`),
        vehicle.exteriorColor.en,
        vehicle.exteriorColor.ar,
        vehicle.exteriorColor.fr,
        String(vehicle.specs.year)
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...matched];
    switch (sort) {
      case 'priceAsc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'priceDesc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'powerDesc':
        sorted.sort((a, b) => b.specs.power - a.specs.power);
        break;
      case 'newest':
        sorted.sort((a, b) => b.specs.year - a.specs.year);
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [vehicles, query, category, sort, t]);

  const hasFilters = query.trim() !== '' || category !== 'all' || sort !== 'featured';

  const clearAll = () => {
    setQuery('');
    setCategory('all');
    setSort('featured');
    inputRef.current?.focus();
  };

  return (
    <div className="shell pb-24 md:pb-32">
      {/* Toolbar */}
      <div
        data-reveal="up"
        className="inventory-toolbar flex flex-col gap-6 border-b border-hairline pb-8"
      >
        {/* Search */}
        <div className="relative w-full md:max-w-md">
          <label htmlFor="inventory-search" className="sr-only">
            {t('searchLabel')}
          </label>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className="pointer-events-none absolute top-1/2 start-4 h-4 w-4 -translate-y-1/2 text-ivory-faint"
          >
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            id="inventory-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t('searchPlaceholder')}
            autoComplete="off"
            className={cn(
              'w-full border border-hairline bg-graphite/60 py-4 pe-12 ps-11 text-sm text-ivory',
              'placeholder:text-ivory-faint focus:border-gold/60 focus:outline-none',
              'transition-colors duration-300',
              '[&::-webkit-search-cancel-button]:appearance-none'
            )}
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t('clearSearch')}
              className="absolute top-1/2 end-4 -translate-y-1/2 text-ivory-faint transition-colors hover:text-gold"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          ) : null}
        </div>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Categories */}
          <div
            role="group"
            aria-label={t('filtersLabel')}
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
          >
            {CATEGORIES.map((key) => (
              <button
                key={key}
                type="button"
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
                className={cn(
                  'shrink-0 border px-4 py-2.5 text-[0.65rem] font-medium tracking-[0.16em] whitespace-nowrap uppercase transition-all duration-300',
                  category === key
                    ? 'border-gold bg-gold text-midnight'
                    : 'border-hairline text-ivory-dim hover:border-gold/50 hover:text-ivory'
                )}
              >
                {t(`filters.${key}`)}
              </button>
            ))}
          </div>

          {/* Sort + count */}
          <div className="flex items-center gap-5">
            <p
              aria-live="polite"
              className="hidden text-[0.65rem] tracking-[0.18em] text-ivory-faint uppercase sm:block"
            >
              {t(results.length === 1 ? 'resultsOne' : 'resultsOther', {
                count: results.length
              })}
            </p>
            <div className="relative">
              <label htmlFor="inventory-sort" className="sr-only">
                {t('sortLabel')}
              </label>
              <select
                id="inventory-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className={cn(
                  'appearance-none border border-hairline bg-graphite/60 py-2.5 pe-10 ps-4 text-[0.65rem] font-medium tracking-[0.16em] text-ivory uppercase',
                  'focus:border-gold/60 focus:outline-none transition-colors duration-300'
                )}
              >
                {SORTS.map((key) => (
                  <option key={key} value={key} className="bg-graphite text-ivory">
                    {t(`sort.${key}`)}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute top-1/2 end-3.5 h-3.5 w-3.5 -translate-y-1/2 text-gold"
              >
                <path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 ? (
        <>
          <p className="mt-6 text-[0.65rem] tracking-[0.18em] text-ivory-faint uppercase sm:hidden">
            {t(results.length === 1 ? 'resultsOne' : 'resultsOther', {
              count: results.length
            })}
          </p>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((vehicle, index) => (
              <VehicleCard
                key={vehicle.slug}
                vehicle={vehicle}
                delay={(index % 3) * 0.07}
                priority={index < 3}
              />
            ))}
          </div>
        </>
      ) : (
        <div
          data-reveal="up"
          className="mt-16 flex flex-col items-center border border-dashed border-hairline px-6 py-20 text-center"
        >
          <span
            aria-hidden="true"
            className="font-display text-5xl font-semibold text-hairline"
            dir="ltr"
          >
            0
          </span>
          <h2 className="mt-6 font-display text-2xl font-semibold text-ivory">
            {t('noResults.title')}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-dim">
            {t('noResults.description')}
          </p>
          <div className="mt-8">
            <Button variant="outline" onClick={clearAll}>
              {t('noResults.clear')}
            </Button>
          </div>
        </div>
      )}

      {hasFilters && results.length > 0 ? (
        <div className="mt-14 flex justify-center">
          <Button variant="ghost" onClick={clearAll}>
            {t('noResults.clear')}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
