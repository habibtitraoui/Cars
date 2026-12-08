'use client';

import Image from 'next/image';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import type {Vehicle} from '@/data/types';
import {formatPrice} from '@/lib/utils';
import {cn} from '@/lib/utils';
import type {Locale} from '@/i18n/routing';
import {BorderBeam} from '@/components/ui/border-beam';

const STATUS_STYLES: Record<Vehicle['status'], string> = {
  available: 'border-gold/60 text-gold',
  reserved: 'border-ivory-faint/60 text-ivory-dim',
  sold: 'border-hairline text-ivory-faint'
};

type Props = {
  vehicle: Vehicle;
  /** Stagger cascade for grids */
  delay?: number;
  priority?: boolean;
  className?: string;
};

/**
 * Vehicle card — shared by the featured grid, inventory results and
 * related-vehicle rails. Entrance handled globally via `data-reveal`;
 * a Vengeance UI champagne beam traces the card on hover.
 */
export function VehicleCard({vehicle, delay = 0, priority = false, className}: Props) {
  const t = useTranslations('Vehicle');
  const tInventory = useTranslations('Inventory');
  const tCommon = useTranslations('Common');
  const locale = useLocale() as Locale;

  const alt = `${vehicle.marque} ${vehicle.model} — ${vehicle.exteriorColor[locale]}`;

  return (
    <article
      className={cn('vehicle-card group relative', className)}
      data-reveal="up"
      data-reveal-delay={delay > 0 ? String(delay) : undefined}
    >
      <Link
        href={`/inventory/${vehicle.slug}`}
        className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
      >
        <div className="vehicle-card-media relative aspect-[4/3] overflow-hidden bg-graphite">
          <Image
            src={vehicle.image}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-[1.2s] ease-luxe group-hover:scale-[1.05]"
          />
          {/* Legibility wash */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
          />
          <span
            className={cn(
              'absolute top-4 start-4 border px-3 py-1.5 text-[0.6rem] font-medium tracking-[0.22em] uppercase backdrop-blur-sm',
              'bg-midnight/50',
              STATUS_STYLES[vehicle.status]
            )}
          >
            {t(`status.${vehicle.status}`)}
          </span>
          <span className="absolute end-4 bottom-4 text-[0.6rem] tracking-[0.2em] text-ivory/80 uppercase">
            {tInventory(`filters.${vehicle.category}`)}
          </span>
        </div>

        <div className="vehicle-card-details mt-5 flex items-start justify-between gap-4 border-t border-hairline pt-4 transition-colors duration-500 group-hover:border-gold/40">
          <div className="min-w-0">
            <p className="text-[0.62rem] font-medium tracking-[0.3em] text-gold uppercase">
              {vehicle.marque}
            </p>
            <h3 className="mt-2 truncate font-display text-xl font-semibold text-ivory md:text-2xl">
              {vehicle.model}
              <span className="ml-2 text-base font-normal text-ivory-faint">
                {vehicle.specs.year}
              </span>
            </h3>
            <p className="mt-1.5 text-sm text-ivory-dim">
              {vehicle.specs.power} hp · 0–100 in {vehicle.specs.acceleration}s
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-base font-medium text-ivory md:text-lg">
              {formatPrice(vehicle.price)}
            </p>
            <span className="mt-2 inline-flex items-center gap-1.5 text-[0.62rem] tracking-[0.2em] text-ivory-faint uppercase transition-colors duration-300 group-hover:text-gold">
              {tCommon('viewDetails')}
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="h-3 w-3 rtl:-scale-x-100"
              >
                <path
                  d="M5 12h13m0 0-5-5m5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </div>
        </div>
      </Link>

      {/* Vengeance UI — beam that traces the card outline on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      >
        <BorderBeam
          colorFrom="#d4a84f"
          colorTo="#e2bd6e"
          duration={7}
          borderWidth={1}
          size={40}
        />
      </div>
    </article>
  );
}
