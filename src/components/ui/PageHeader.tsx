import Image from 'next/image';
import {cn} from '@/lib/utils';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional photographic backdrop */
  image?: string;
  className?: string;
};

/**
 * Interior page masthead — fixed-header safe padding, gold eyebrow,
 * oversized display title, optional image backdrop.
 */
export function PageHeader({eyebrow, title, description, image, className}: Props) {
  return (
    <section
      className={cn(
        'page-masthead relative overflow-hidden border-b border-hairline',
        image ? 'bg-midnight' : 'bg-midnight-soft',
        className
      )}
    >
      {image ? (
        <div className="absolute inset-0" aria-hidden="true">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-midnight/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-midnight/60" />
        </div>
      ) : null}

      <div className="shell relative z-10 pt-32 pb-14 md:pt-44 md:pb-20">
        <p className="eyebrow" data-reveal="up">
          {eyebrow}
        </p>
        <h1
          className="mt-6 max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.98] font-semibold uppercase"
          data-reveal="up"
          data-reveal-delay="0.08"
        >
          {title}
        </h1>
        {description ? (
          <p
            className="mt-6 max-w-2xl text-base leading-relaxed text-ivory-dim md:text-lg"
            data-reveal="up"
            data-reveal-delay="0.16"
          >
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
