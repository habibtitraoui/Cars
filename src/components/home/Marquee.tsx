import {getTranslations} from 'next-intl/server';

/** Thin gold-bordered ticker strip between hero and featured. */
export async function Marquee() {
  const t = await getTranslations('Marquee');
  const text = t('text');

  return (
    <div
      className="overflow-hidden border-y border-hairline bg-midnight-soft py-4"
      aria-hidden="true"
      dir="ltr"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="px-6 text-[0.68rem] font-medium tracking-[0.35em] whitespace-nowrap text-ivory-faint uppercase"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
