import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {TextMorph} from '@/components/ui/text-morph';

/** Full-bleed closing banner with the showroom exterior at night. */
export async function CallToAction() {
  const t = await getTranslations('CTA');
  const rotor = t.raw('rotor') as string[];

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

        {/* Forge UI — rotating value props between champagne rules */}
        <div
          aria-hidden="true"
          data-reveal="up"
          data-reveal-delay="0.2"
          className="mt-8 flex w-full max-w-2xl items-center justify-center gap-4 sm:gap-6"
        >
          <span className="h-px w-8 shrink-0 bg-gold/50 sm:w-14" />
          <span className="flex min-w-[13rem] justify-center sm:min-w-[21rem]">
            <TextMorph
              words={rotor}
              interval={2900}
              className="justify-center text-[0.7rem] font-medium tracking-[0.26em] text-gold uppercase sm:text-[0.75rem]"
            />
          </span>
          <span className="h-px w-8 shrink-0 bg-gold/50 sm:w-14" />
        </div>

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
