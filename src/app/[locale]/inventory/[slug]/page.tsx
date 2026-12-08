import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {Link} from '@/i18n/navigation';
import {vehicles, getVehicle, getRelatedVehicles} from '@/data/vehicles';
import {VehicleGallery} from '@/components/vehicle/VehicleGallery';
import {VehicleCard} from '@/components/vehicles/VehicleCard';
import {Button} from '@/components/ui/Button';
import {JsonLd} from '@/components/seo/JsonLd';
import {formatDecimal, formatNumber, formatPrice} from '@/lib/utils';
import type {Locale} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string; slug: string}>;
};

export function generateStaticParams() {
  return vehicles.map((vehicle) => ({slug: vehicle.slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, slug} = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) return {};

  const t = await getTranslations({locale, namespace: 'Metadata'});
  return {
    title: `${vehicle.marque} ${vehicle.model}`,
    description: t('vehicle.description', {
      year: String(vehicle.specs.year),
      marque: vehicle.marque,
      model: vehicle.model,
      power: String(vehicle.specs.power),
      acceleration: formatDecimal(vehicle.specs.acceleration)
    }),
    openGraph: {
      title: `${vehicle.marque} ${vehicle.model} · OBSIDIAN`,
      images: [{url: vehicle.image}]
    }
  };
}

export default async function VehiclePage({params}: Props) {
  const {locale, slug} = await params;
  const vehicle = getVehicle(slug);
  if (!vehicle) notFound();

  setRequestLocale(locale);
  const currentLocale = locale as Locale;

  const t = await getTranslations('Vehicle');
  const tNav = await getTranslations('Nav');
  const tInventory = await getTranslations('Inventory');

  const related = getRelatedVehicles(vehicle, 3);
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obsidian-motors.com'
  ).replace(/\/$/, '');
  const canonical = `${siteUrl}/${locale}/inventory/${vehicle.slug}`;
  const alt = `${vehicle.marque} ${vehicle.model}`;

  const specRows: {label: string; value: string}[] = [
    {label: t('specs.year'), value: String(vehicle.specs.year)},
    {
      label: t('specs.mileage'),
      value: t('mileageValue', {value: formatNumber(vehicle.specs.mileage)})
    },
    {label: t('specs.exterior'), value: vehicle.exteriorColor[currentLocale]},
    {label: t('specs.engine'), value: t(`engine.${vehicle.specs.engine}`)},
    {
      label: t('specs.transmission'),
      value: t(`transmission.${vehicle.specs.transmission}`)
    },
    {
      label: t('specs.drivetrain'),
      value: t(`drivetrain.${vehicle.specs.drivetrain}`)
    },
    {label: t('specs.seats'), value: String(vehicle.specs.seats)}
  ];
  if (vehicle.range) {
    specRows.push({
      label: t('specs.range'),
      value: `${formatNumber(vehicle.range)} km`
    });
  }
  if (vehicle.battery) {
    specRows.push({label: t('specs.battery'), value: vehicle.battery});
  }
  specRows.push({label: t('specs.stock'), value: vehicle.stock});

  const keyStats = [
    {
      label: t('specs.power'),
      value: String(vehicle.specs.power),
      unit: 'hp'
    },
    {
      label: t('specs.acceleration'),
      value: formatDecimal(vehicle.specs.acceleration),
      unit: 's'
    },
    {
      label: t('specs.topSpeed'),
      value: String(vehicle.specs.topSpeed),
      unit: 'km/h'
    }
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Car',
      name: `${vehicle.marque} ${vehicle.model}`,
      brand: {'@type': 'Brand', name: vehicle.marque},
      model: vehicle.model,
      vehicleModelDate: String(vehicle.specs.year),
      image: vehicle.gallery.map((image) => `${siteUrl}${image}`),
      url: canonical,
      itemCondition: 'https://schema.org/UsedCondition',
      offers: {
        '@type': 'Offer',
        price: vehicle.price,
        priceCurrency: 'USD',
        availability:
          vehicle.status === 'available'
            ? 'https://schema.org/InStock'
            : vehicle.status === 'reserved'
              ? 'https://schema.org/PreOrder'
              : 'https://schema.org/SoldOut',
        url: canonical
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: tNav('home'),
          item: `${siteUrl}/${locale}`
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: t('breadcrumb'),
          item: `${siteUrl}/${locale}/inventory`
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${vehicle.marque} ${vehicle.model}`,
          item: canonical
        }
      ]
    }
  ];

  return (
    <article className="vehicle-detail-page">
      <JsonLd data={jsonLd} />

      <div className="shell pt-28 md:pt-36">
        {/* Breadcrumb */}
        <nav aria-label={t('breadcrumb')} data-reveal="up">
          <ol className="flex flex-wrap items-center gap-2 text-[0.65rem] tracking-[0.18em] text-ivory-faint uppercase">
            <li>
              <Link href="/" className="transition-colors hover:text-gold">
                {tNav('home')}
              </Link>
            </li>
            <li aria-hidden="true" className="text-hairline">
              /
            </li>
            <li>
              <Link href="/inventory" className="transition-colors hover:text-gold">
                {t('breadcrumb')}
              </Link>
            </li>
            <li aria-hidden="true" className="text-hairline">
              /
            </li>
            <li aria-current="page" className="text-gold">
              {vehicle.marque} {vehicle.model}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Gallery */}
          <div className="lg:col-span-7 xl:col-span-8">
            <VehicleGallery key={vehicle.slug} gallery={vehicle.gallery} alt={alt} />
          </div>

          {/* Info panel */}
          <div className="vehicle-detail-info lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div
                data-reveal="up"
                className="flex items-center justify-between gap-4"
              >
                <span
                  className={
                    vehicle.status === 'available'
                      ? 'border border-gold/60 px-3 py-1.5 text-[0.6rem] font-medium tracking-[0.22em] text-gold uppercase'
                      : 'border border-hairline px-3 py-1.5 text-[0.6rem] font-medium tracking-[0.22em] text-ivory-dim uppercase'
                  }
                >
                  {t(`status.${vehicle.status}`)}
                </span>
                <span className="text-[0.6rem] tracking-[0.2em] text-ivory-faint uppercase" dir="ltr">
                  {vehicle.stock}
                </span>
              </div>

              <div data-reveal="up" data-reveal-delay="0.08" className="mt-6">
                <p className="text-[0.68rem] font-medium tracking-[0.3em] text-gold uppercase" dir="ltr">
                  {vehicle.marque}
                </p>
                <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1] font-semibold uppercase">
                  {vehicle.model}
                </h1>
                <p className="mt-4 font-display text-2xl font-medium text-ivory md:text-3xl">
                  {formatPrice(vehicle.price)}
                </p>
              </div>

              {/* Key stats */}
              <dl
                data-reveal="up"
                data-reveal-delay="0.14"
                className="mt-8 grid grid-cols-3 border-y border-hairline"
              >
                {keyStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-r border-hairline px-3 py-5 text-center last:border-r-0"
                  >
                    <dd className="font-display text-xl font-semibold text-ivory md:text-2xl" dir="ltr">
                      {stat.value}
                      <span className="ml-1 text-xs font-normal text-gold">{stat.unit}</span>
                    </dd>
                    <dt className="mt-2 text-[0.58rem] tracking-[0.16em] text-ivory-faint uppercase">
                      {stat.label}
                    </dt>
                  </div>
                ))}
              </dl>

              <p
                data-reveal="up"
                data-reveal-delay="0.2"
                className="mt-7 text-sm leading-relaxed text-ivory-dim md:text-base"
              >
                {vehicle.description[currentLocale]}
              </p>

              <div
                data-reveal="up"
                data-reveal-delay="0.26"
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/contact" variant="gold">
                  {t('enquire')}
                </Button>
                <Button href="/contact" variant="outline">
                  {t('bookViewing')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications + equipment */}
      <section className="vehicle-specs-section mt-20 border-t border-hairline bg-midnight-soft section-y" aria-labelledby="specs-title">
        <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow" data-reveal="up">
              {t('overview')}
            </p>
            <h2
              id="specs-title"
              className="mt-5 text-[clamp(1.7rem,3.5vw,2.75rem)] font-semibold uppercase"
              data-reveal="up"
              data-reveal-delay="0.06"
            >
              {t('specifications')}
            </h2>

            <dl className="mt-10 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-12">
              {specRows.map((row, index) => (
                <div
                  key={row.label}
                  data-reveal="up"
                  data-reveal-delay={String((index % 6) * 0.05)}
                  className="flex items-baseline justify-between gap-6 border-b border-hairline py-4"
                >
                  <dt className="text-[0.65rem] tracking-[0.18em] text-ivory-faint uppercase">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-ivory">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-5">
            <span className="eyebrow" data-reveal="up" aria-hidden="true">
              &nbsp;
            </span>
            <h2
              className="mt-5 text-[clamp(1.7rem,3.5vw,2.75rem)] font-semibold uppercase"
              data-reveal="up"
              data-reveal-delay="0.06"
            >
              {t('equipment')}
            </h2>
            <ul className="vehicle-features mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {vehicle.features.map((feature, index) => (
                <li
                  key={feature}
                  data-reveal="up"
                  data-reveal-delay={String((index % 4) * 0.05)}
                  className="flex items-center gap-3.5 border-b border-hairline pb-4 text-sm text-ivory-dim"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4 shrink-0 text-gold"
                  >
                    <path
                      d="m5 12.5 4.5 4.5L19 7.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {t(`features.${feature}`)}
                </li>
              ))}
            </ul>

            <div className="mt-10 border border-hairline bg-graphite/50 p-6">
              <p className="text-[0.62rem] tracking-[0.24em] text-gold uppercase">
                {t('breadcrumb')}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ivory-dim">
                {tInventory('description')}
              </p>
              <div className="mt-5">
                <Button href="/inventory" variant="outline">
                  {t('backToCollection')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="shell section-y" aria-labelledby="related-title">
        <div className="flex items-end justify-between gap-6">
          <div data-reveal="up">
            <p className="eyebrow">{t('breadcrumb')}</p>
            <h2
              id="related-title"
              className="mt-5 text-[clamp(1.7rem,3.5vw,2.75rem)] font-semibold uppercase"
            >
              {t('related')}
            </h2>
          </div>
        </div>
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((relatedVehicle, index) => (
            <VehicleCard
              key={relatedVehicle.slug}
              vehicle={relatedVehicle}
              delay={index * 0.08}
            />
          ))}
        </div>
      </section>
    </article>
  );
}
