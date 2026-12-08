import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {getTranslations} from 'next-intl/server';
import {CinematicJourney} from '@/components/home/CinematicJourney';
import {Marquee} from '@/components/home/Marquee';
import {FeaturedVehicles} from '@/components/home/FeaturedVehicles';
import {HorizontalGallery, type GalleryItem} from '@/components/home/HorizontalGallery';
import {ExperienceSection} from '@/components/home/ExperienceSection';
import {QuoteSection} from '@/components/home/QuoteSection';
import {CallToAction} from '@/components/home/CallToAction';
import {JsonLd} from '@/components/seo/JsonLd';
import {getVehicle} from '@/data/vehicles';
import {showroom} from '@/data/showroom';
import type {Locale} from '@/i18n/routing';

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
    // The homepage title already carries the brand — skip the template.
    title: {absolute: t('home.title')},
    description: t('home.description')
  };
}

export default async function HomePage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obsidian-motors.com'
  ).replace(/\/$/, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: 'OBSIDIAN',
        alternateName: 'أوبيسيديان',
        url: `${siteUrl}/${locale}`,
        description:
          'Private luxury automotive house in Algiers, curating extraordinary motorcars since 2004.',
        sameAs: showroom.social.map((item) => item.url)
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'OBSIDIAN',
        url: `${siteUrl}/${locale}`,
        inLanguage: ['ar', 'fr', 'en'],
        publisher: {'@id': `${siteUrl}/#organization`}
      },
      {
        '@type': 'AutoDealer',
        '@id': `${siteUrl}/#dealer`,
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
        parentOrganization: {'@id': `${siteUrl}/#organization`}
      }
    ]
  };

  const galleryVehicles = ['solaris-one', 'aurelia-gt', 'meridian-x', 'zephyr-r']
    .map((slug) => getVehicle(slug))
    .filter((vehicle): vehicle is NonNullable<typeof vehicle> => Boolean(vehicle));

  const galleryItems: GalleryItem[] = [
    ...galleryVehicles.map((vehicle) => ({
      image: vehicle.image,
      title: `${vehicle.marque} ${vehicle.model}`,
      subtitle: vehicle.exteriorColor[locale as Locale]
    })),
    {
      image: '/images/showroom-interior.jpg',
      title: 'OBSIDIAN SALON',
      subtitle:
        locale === 'ar'
          ? 'صالة العرض، الجزائر العاصمة'
          : locale === 'fr'
            ? 'Le salon, Alger'
            : 'The salon, Algiers'
    }
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <CinematicJourney />
      <Marquee />
      <FeaturedVehicles />
      <HorizontalGallery items={galleryItems} />
      <ExperienceSection />
      <QuoteSection />
      <CallToAction />
    </>
  );
}
