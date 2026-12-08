import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {SectionHeading} from '@/components/ui/SectionHeading';
import StatsCounter from '@/components/ui/stats-counter';
import {BorderBeam} from '@/components/ui/border-beam';

const ITEM_KEYS = ['private', 'sourcing', 'delivery', 'aftercare'] as const;
const STAT_KEYS = ['years', 'vehicles', 'clients', 'countries'] as const;

/** Split a translated stat like "1,400+" / "+20" / "98 %" into
 *  a numeric value plus the affixes around it. */
function parseStat(raw: string): {value: number; prefix: string; suffix: string} {
  const match = raw.match(/^(\D*?)([\d\u00A0\u202F.,\s]+?)(\D*)$/);
  if (!match) return {value: Number.NaN, prefix: '', suffix: ''};
  const digits = match[2].replace(/[^\d]/g, '');
  return {
    value: Number(digits),
    prefix: match[1],
    suffix: match[3]
  };
}

/** The house experience: service pillars, showroom image and key numbers. */
export async function ExperienceSection() {
  const t = await getTranslations('Experience');
  const tStats = await getTranslations('Stats');

  return (
    <section
      className="section-y border-y border-hairline bg-midnight"
      aria-labelledby="experience-title"
    >
      <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Copy + pillars */}
        <div>
          <SectionHeading
            id="experience-title"
            eyebrow={t('eyebrow')}
            title={t('title')}
            description={t('description')}
          />

          <ul className="mt-12 space-y-0">
            {ITEM_KEYS.map((key, index) => (
              <li
                key={key}
                data-reveal="up"
                data-reveal-delay={String(index * 0.07)}
                className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1 border-t border-hairline py-6 last:border-b"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-medium text-gold"
                  dir="ltr"
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ivory md:text-xl">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ivory-dim md:text-base">
                    {t(`items.${key}.description`)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Image + stats */}
        <div className="flex flex-col gap-12">
          <div
            data-reveal="scale"
            className="relative aspect-[4/5] overflow-hidden bg-graphite lg:aspect-[3/4]"
          >
            <Image
              src="/images/showroom-interior.jpg"
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent"
            />
            {/* Vengeance UI — champagne beam orbiting the salon photograph */}
            <BorderBeam
              colorFrom="#d4a84f"
              colorTo="#e2bd6e"
              duration={12}
              borderWidth={1}
              size={90}
            />
          </div>

          <dl className="grid grid-cols-2 gap-x-8 gap-y-10">
            {STAT_KEYS.map((key, index) => {
              const raw = tStats(`${key}.value`);
              const {value, prefix, suffix} = parseStat(raw);
              return (
                <div
                  key={key}
                  data-reveal="up"
                  data-reveal-delay={String(index * 0.08)}
                  className="border-t border-hairline pt-5"
                >
                  <dd className="font-display text-[clamp(2rem,4vw,3rem)] leading-none font-semibold text-gold">
                    {Number.isFinite(value) ? (
                      <StatsCounter value={value} prefix={prefix} suffix={suffix} />
                    ) : (
                      raw
                    )}
                  </dd>
                  <dt className="mt-3 text-[0.68rem] tracking-[0.2em] text-ivory-faint uppercase">
                    {tStats(`${key}.label`)}
                  </dt>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
