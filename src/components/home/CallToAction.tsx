import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';

/** Full-bleed closing banner with the showroom exterior at night. */
export async function CallToAction() {
  const t = await getTranslations('CTA');

  return (
    <section
      className="relative overflow-hidden border-t border-hairline"
      aria-labelledby="cta-title"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/showroom-exterior.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-midnight/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/60" />
      </div>

      <div className="shell relative z-10 section-y flex flex-col items-center text-center">
        <p data-reveal="up" className="eyebrow justify-center">
          {t('eyebrow')}
        </p>
        <h2
          id="cta-title"
          data-reveal="up"
          data-reveal-delay="0.08"
          className="mt-6 max-w-3xl text-[clamp(2rem,5vw,4rem)] leading-[1.05] font-semibold uppercase"
        >
          {t('title')}
        </h2>
        <p
          data-reveal="up"
          data-reveal-delay="0.16"
          className="mt-6 max-w-xl text-base leading-relaxed text-ivory-dim md:text-lg"
        >
          {t('description')}
        </p>
        <div
          data-reveal="up"
          data-reveal-delay="0.24"
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="/contact" variant="gold" size="lg">
            {t('primary')}
          </Button>
          <Button href="/inventory" variant="outline" size="lg">
            {t('secondary')}
          </Button>
        </div>
      </div>
    </section>
  );
}
