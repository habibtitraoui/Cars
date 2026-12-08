import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {PageHeader} from '@/components/ui/PageHeader';
import {SectionHeading} from '@/components/ui/SectionHeading';
import {Button} from '@/components/ui/Button';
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
    title: t('about.title'),
    description: t('about.description')
  };
}

const VALUE_KEYS = ['provenance', 'discretion', 'passion', 'craft'] as const;

export default async function AboutPage({params}: Props) {
  const {locale} = await params;
  setRequestLocale(locale);
  const currentLocale = locale as Locale;

  const t = await getTranslations('About');

  return (
    <>
      <PageHeader
        eyebrow={t('eyebrow')}
        title={t('title')}
        description={t('lead')}
        image="/images/about-hero.jpg"
      />

      {/* Story — editorial two-column */}
      <section className="shell section-y" aria-labelledby="story-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32" data-reveal="up">
              <p className="eyebrow">{t('eyebrow')}</p>
              <h2
                id="story-title"
                className="mt-5 text-[clamp(1.8rem,4vw,3rem)] leading-[1.05] font-semibold uppercase"
              >
                {t('story.title')}
              </h2>
              <span className="mt-6 block h-px w-16 bg-gold" aria-hidden="true" />
            </div>
          </div>
          <div className="space-y-8 lg:col-span-8">
            <p
              data-reveal="up"
              className="font-editorial text-[clamp(1.25rem,2.4vw,1.75rem)] leading-[1.5] text-ivory italic"
            >
              {t('story.p1')}
            </p>
            <p
              data-reveal="up"
              data-reveal-delay="0.1"
              className="text-base leading-relaxed text-ivory-dim md:text-lg"
            >
              {t('story.p2')}
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        className="border-y border-hairline bg-midnight-soft section-y"
        aria-labelledby="values-title"
      >
        <div className="shell">
          <SectionHeading id="values-title" eyebrow={t('eyebrow')} title={t('values.title')} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUE_KEYS.map((key, index) => (
              <article
                key={key}
                data-reveal="up"
                data-reveal-delay={String(index * 0.08)}
                className="group border border-hairline bg-graphite/40 p-7 transition-colors duration-500 hover:border-gold/40"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-medium text-gold"
                  dir="ltr"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-ivory">
                  {t(`values.items.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-dim">
                  {t(`values.items.${key}.description`)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="shell section-y" aria-labelledby="timeline-title">
        <SectionHeading eyebrow={t('eyebrow')} title={t('timeline.title')} />
        <ol className="mt-14 border-s border-hairline ps-6 md:ps-10">
          {showroom.timeline.map((entry, index) => (
            <li
              key={entry.year}
              data-reveal="up"
              data-reveal-delay={String(index * 0.06)}
              className="relative pb-12 last:pb-0"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -start-[calc(1.5rem+5px)] h-2.5 w-2.5 rounded-full bg-gold ring-4 ring-midnight md:-start-[calc(2.5rem+5px)]"
              />
              <p className="font-display text-sm font-medium tracking-[0.2em] text-gold" dir="ltr">
                {entry.year}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-ivory md:text-2xl">
                {entry.title[currentLocale]}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ivory-dim md:text-base">
                {entry.description[currentLocale]}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-hairline bg-midnight-soft section-y">
        <div className="shell flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div data-reveal="up" className="max-w-xl">
            <h2 className="text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold uppercase">
              {t('cta.title')}
            </h2>
            <p className="mt-4 text-base text-ivory-dim">{t('cta.description')}</p>
          </div>
          <div data-reveal="up" data-reveal-delay="0.1" className="flex flex-wrap gap-4">
            <Button href="/contact" variant="gold" size="lg">
              {t('cta.primary')}
            </Button>
            <Button href="/inventory" variant="outline" size="lg">
              {t('cta.secondary')}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
