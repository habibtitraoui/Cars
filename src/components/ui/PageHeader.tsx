import Image from 'next/image';
import {cn} from '@/lib/utils';
import TextReveal from '@/components/ui/text-reveal';
import TextShimmer from '@/components/ui/text-shimmer';
import {StarsBackground} from '@/components/ui/stars-background';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Optional photographic backdrop */
  image?: string;
  className?: string;
};

/**
 * Interior page masthead — fixed-header safe padding, gold eyebrow
 * (Forge UI shimmer), oversized display title revealed word-by-word
 * (Forge UI text-reveal), optional photographic backdrop; without a
 * photo, an Animate UI starfield stands in.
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
      ) : (
        <div className="absolute inset-0" aria-hidden="true">
          <StarsBackground className="h-full w-full" starColor="#f4f3ef" />
        </div>
      )}

      <div className="shell relative z-10 pt-32 pb-14 md:pt-44 md:pb-20">
        <p className="eyebrow" data-reveal="up">
          <TextShimmer
            as="span"
            duration={2.6}
            repeatDelay={4}
            className="[--base-color:#d4a84f] [--base-gradient-color:#fdf0d5]"
          >
            {eyebrow}
          </TextShimmer>
        </p>
        <TextReveal
          as="h1"
          text={title}
          staggerDelay={0.14}
          className="mt-6 max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.98] font-semibold uppercase"
        />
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
