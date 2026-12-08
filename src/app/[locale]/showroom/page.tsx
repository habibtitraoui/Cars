import type {Metadata} from 'next';
import Image from 'next/image';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {PageHeader} from '@/components/ui/PageHeader';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Button, buttonClassName} from '@/components/ui/Button';
import {JsonLd} from '@/components/seo/JsonLd';
import {showroom} from '@/data/showroom';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Metadata'});
  return {
    title: t('showroom.title'),
    description: t('showroom.description')
  };
}

const SERVICE_KEYS = ['lounge', 'workshop', 'transfer'] as const;

export default async function ShowroomPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Showroom');
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obsidian-motors.com'
  ).replace(/\/$/, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    name: 'OBSIDIAN',
    url: `${siteUrl}/${locale}`,
    telephone: showroom.phone,
    email: showroom.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '12, Route de Bir Mourad Raïs',
      addressLocality: 'Algiers',
      postalCode: '16000',
      addressCountry: 'DZ'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: showroom.coordinates.lat,
      longitude: showroom.coordinates.lng
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Saturday',
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday'
      ],
      opens: '09:00',
      closes: '19:00'
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('lead')}
        image="/images/showroom-interior.jpg"
      />

      {/* Services */}
      <section className="shell section-y" aria-labelledby="services-title">
        <SectionHeading
          id="services-title"
          eyebrow={t('eyebrow')}
          title={t('experienceTitle')}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICE_KEYS.map((key, index) => (
            <article
              key={key}
              data-reveal="up"
              data-reveal-delay={String(index * 0.08)}
              className="group relative overflow-hidden border border-hairline bg-graphite/40 p-8 transition-colors duration-500 hover:border-gold/40"
            >
              <span
                aria-hidden="true"
                className="font-display text-sm font-medium text-gold"
                dir="ltr"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-8 font-display text-xl font-semibold text-ivory md:text-2xl">
                {t(`services.${key}.title`)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory-dim md:text-base">
                {t(`services.${key}.description`)}
              </p>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px scale-x-0 bg-gold transition-transform duration-700 ease-luxe group-hover:scale-x-100"
              />
            </article>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section
        className="border-y border-hairline bg-midnight-soft section-y"
        aria-labelledby="gallery-title"
      >
        <div className="shell">
          <SectionHeading
            id="gallery-title"
            eyebrow={t('eyebrow')}
            title={t('gallery.title')}
            description={t('gallery.description')}
          />
          <div className="mt-14 grid gap-5 md:grid-cols-12">
            <figure
              data-reveal="scale"
              className="relative aspect-[16/10] overflow-hidden bg-graphite md:col-span-7"
            >
              <Image
                src="/images/showroom-exterior.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-[1.03]"
              />
            </figure>
            <figure
              data-reveal="scale"
              data-reveal-delay="0.1"
              className="relative aspect-[16/10] overflow-hidden bg-graphite md:col-span-5"
            >
              <Image
                src="/images/details/interior.jpg"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-[1.03]"
              />
            </figure>
            <figure
              data-reveal="scale"
              data-reveal-delay="0.15"
              className="relative aspect-[21/9] overflow-hidden bg-graphite md:col-span-12"
            >
              <Image
                src="/images/location-city.jpg"
                alt=""
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-[1.4s] ease-luxe hover:scale-[1.03]"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="shell section-y" aria-labelledby="location-title">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              id="location-title"
              eyebrow={t('location.eyebrow')}
              title={t('location.title')}
            />
            <dl className="mt-10 space-y-0">
              <div
                data-reveal="up"
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hairline py-5 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="text-[0.65rem] tracking-[0.2em] text-ivory-faint uppercase">
                  {t('location.addressLabel')}
                </dt>
                <dd className="text-sm leading-relaxed text-ivory md:text-base">
                  {t('location.address')}
                </dd>
              </div>
              <div
                data-reveal="up"
                data-reveal-delay="0.06"
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hairline py-5 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="text-[0.65rem] tracking-[0.2em] text-ivory-faint uppercase">
                  {t('location.hoursLabel')}
                </dt>
                <dd className="text-sm text-ivory md:text-base">
                  {t('location.hours')}
                  <span className="mt-1 block text-sm text-ivory-faint">
                    {t('location.hoursNote')}
                  </span>
                </dd>
              </div>
              <div
                data-reveal="up"
                data-reveal-delay="0.12"
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hairline py-5 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="text-[0.65rem] tracking-[0.2em] text-ivory-faint uppercase">
                  {t('location.phoneLabel')}
                </dt>
                <dd>
                  <a
                    href={showroom.phoneHref}
                    dir="ltr"
                    className="text-sm text-ivory link-underline hover:text-gold md:text-base"
                  >
                    {showroom.phone}
                  </a>
                </dd>
              </div>
              <div
                data-reveal="up"
                data-reveal-delay="0.18"
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-hairline py-5 sm:grid-cols-[9rem_1fr]"
              >
                <dt className="text-[0.65rem] tracking-[0.2em] text-ivory-faint uppercase">
                  {t('location.emailLabel')}
                </dt>
                <dd>
                  <a
                    href={`mailto:${showroom.email}`}
                    dir="ltr"
                    className="text-sm text-ivory link-underline hover:text-gold md:text-base"
                  >
                    {showroom.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div data-reveal="up" data-reveal-delay="0.22" className="mt-9 flex flex-wrap gap-4">
              <a
                href={showroom.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClassName('gold')}
              >
                {t('location.directions')}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-3.5 w-3.5 rtl:-scale-x-100"
                >
                  <path
                    d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <Button href="/contact" variant="outline">
                {t('location.mapNote')}
              </Button>
            </div>
          </div>

          {/* Map-style visual */}
          <div data-reveal="scale" className="relative min-h-[380px] overflow-hidden border border-hairline bg-graphite lg:min-h-full">
            <Image
              src="/images/location-city.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-midnight/45" />
            {/* Pin */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
              <span className="relative flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-4 w-4 rounded-full bg-gold ring-4 ring-midnight/70" />
              </span>
              <span className="border border-hairline bg-midnight/85 px-4 py-2 text-[0.62rem] tracking-[0.24em] text-gold uppercase backdrop-blur-sm">
                OBSIDIAN
              </span>
            </div>
            <p className="absolute right-4 bottom-4 left-4 text-center text-[0.6rem] tracking-[0.18em] text-ivory-dim uppercase">
              {t('location.mapNote')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
