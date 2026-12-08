import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {PageHeader} from '@/components/ui/PageHeader';
import {ContactForm} from '@/components/contact/ContactForm';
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
    title: t('contact.title'),
    description: t('contact.description')
  };
}

export default async function ContactPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);

  const t = await getTranslations('Contact');
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obsidian-motors.com'
  ).replace(/\/$/, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: t('title'),
    url: `${siteUrl}/${locale}/contact`,
    mainEntity: {
      '@type': 'Organization',
      name: 'OBSIDIAN',
      telephone: showroom.phone,
      email: showroom.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '12, Route de Bir Mourad Raïs',
        addressLocality: 'Algiers',
        postalCode: '16000',
        addressCountry: 'DZ'
      }
    }
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('description')}
        image="/images/showroom-exterior.jpg"
        className="contact-masthead"
      />

      <section className="shell section-y" aria-label={t('title')}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Direct lines */}
          <div className="lg:col-span-5">
            <h2
              className="text-[clamp(1.5rem,3vw,2.25rem)] font-semibold uppercase"
              data-reveal="up"
            >
              {t('info.title')}
            </h2>

            <div className="mt-8 space-y-4">
              <a
                href={showroom.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-reveal="up"
                className="group flex items-start gap-5 border border-hairline p-6 transition-colors duration-500 hover:border-gold/50"
              >
                <span aria-hidden="true" className="mt-0.5 text-gold">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path
                      d="M12 21s-6.5-5.4-6.5-10a6.5 6.5 0 1 1 13 0c0 4.6-6.5 10-6.5 10Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <circle cx="12" cy="11" r="2.4" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
                <span>
                  <span className="block text-[0.6rem] tracking-[0.24em] text-ivory-faint uppercase">
                    {t('info.visit')}
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-ivory">
                    {t('info.title')}
                  </span>
                  <span className="mt-1 block text-sm text-ivory-dim" dir="ltr">
                    12, Route de Bir Mourad Raïs — Algiers
                  </span>
                </span>
              </a>

              <a
                href={showroom.phoneHref}
                data-reveal="up"
                data-reveal-delay="0.07"
                className="group flex items-start gap-5 border border-hairline p-6 transition-colors duration-500 hover:border-gold/50"
              >
                <span aria-hidden="true" className="mt-0.5 text-gold">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path
                      d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  <span className="block text-[0.6rem] tracking-[0.24em] text-ivory-faint uppercase">
                    {t('info.call')}
                  </span>
                  <span className="mt-2 block text-sm text-ivory" dir="ltr">
                    {showroom.phone}
                  </span>
                </span>
              </a>

              <a
                href={`mailto:${showroom.email}`}
                data-reveal="up"
                data-reveal-delay="0.14"
                className="group flex items-start gap-5 border border-hairline p-6 transition-colors duration-500 hover:border-gold/50"
              >
                <span aria-hidden="true" className="mt-0.5 text-gold">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="m4.5 7 7.5 5.5L19.5 7" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
                <span>
                  <span className="block text-[0.6rem] tracking-[0.24em] text-ivory-faint uppercase">
                    {t('info.write')}
                  </span>
                  <span className="mt-2 block text-sm text-ivory" dir="ltr">
                    {showroom.email}
                  </span>
                </span>
              </a>

              <div
                data-reveal="up"
                data-reveal-delay="0.21"
                className="border border-hairline p-6"
              >
                <span className="block text-[0.6rem] tracking-[0.24em] text-ivory-faint uppercase">
                  {t('info.follow')}
                </span>
                <ul className="mt-4 flex flex-wrap gap-3">
                  {showroom.social.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border border-hairline px-4 py-2 text-[0.62rem] tracking-[0.18em] text-ivory-dim uppercase transition-colors duration-300 hover:border-gold/60 hover:text-gold"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
