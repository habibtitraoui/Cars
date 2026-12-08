import {getTranslations} from 'next-intl/server';
import Auralis from '@/components/ui/auralis';

/** Editorial pull-quote in the serif voice, floated on a Forge UI
 *  WebGL aurora tinted to OBSIDIAN's champagne palette. */
export async function QuoteSection() {
  const t = await getTranslations('Quote');

  return (
    <section
      className="relative overflow-hidden border-y border-hairline"
      aria-label={t('author')}
    >
      {/* Forge UI — "Auralis" noise-aurora backdrop (paused off-screen
          and under reduced motion; gold re-tint of the default red). */}
      <div aria-hidden="true" className="absolute inset-0">
        <Auralis
          height="100%"
          speed={0.22}
          grain={0.5}
          colors={['#d4a84f', '#7a5c22', '#191206']}
          className="h-full"
        />
        <div className="absolute inset-0 bg-midnight/45" />
      </div>

      <div className="shell section-y relative z-10">
        <blockquote
          data-reveal="up"
          className="relative mx-auto max-w-4xl text-center"
        >
          <span
            aria-hidden="true"
            className="absolute -top-10 left-1/2 -translate-x-1/2 font-editorial text-8xl leading-none text-gold/30 select-none"
          >
            &ldquo;
          </span>
          <p className="font-editorial text-[clamp(1.5rem,3.6vw,2.75rem)] leading-[1.3] font-normal text-ivory italic">
            {t('text')}
          </p>
          <footer className="mt-8 flex flex-col items-center gap-2">
            <span className="h-px w-12 bg-gold" aria-hidden="true" />
            <cite className="text-[0.7rem] tracking-[0.28em] text-gold not-italic uppercase">
              {t('author')}
            </cite>
            <span className="text-[0.65rem] tracking-[0.2em] text-ivory-faint uppercase">
              {t('role')}
            </span>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
