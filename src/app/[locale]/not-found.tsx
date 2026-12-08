import {getLocale, getTranslations} from 'next-intl/server';
import {Button} from '@/components/ui/Button';
import {StarsBackground} from '@/components/ui/stars-background';

/**
 * Localized 404 — rendered by `app/[locale]/[...rest]/page.tsx`
 * calling `notFound()`. Drifts on an Animate UI starfield.
 */
export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations({locale, namespace: 'NotFound'});

  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden py-32 text-center">
      <div aria-hidden="true" className="absolute inset-0">
        <StarsBackground
          className="h-full w-full"
          starColor="#f4f3ef"
          factor={0.04}
          pointerEvents={false}
        />
      </div>

      <div className="shell relative z-10 flex flex-col items-center">
        <p
          className="font-display text-[clamp(5rem,18vw,12rem)] leading-none font-semibold text-gold"
          dir="ltr"
        >
          {t('code')}
        </p>
        <h1 className="mt-6 text-[clamp(1.6rem,4vw,2.75rem)] font-semibold uppercase">
          {t('title')}
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory-dim md:text-base">
          {t('description')}
        </p>
        <div className="mt-10">
          <Button href="/" variant="gold" size="lg">
            {t('back')}
          </Button>
        </div>
      </div>
    </section>
  );
}
