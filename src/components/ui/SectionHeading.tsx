import {cn} from '@/lib/utils';
import TextAnimation from '@/components/ui/stagger-text';
import TextShimmer from '@/components/ui/text-shimmer';

type HeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
  /** Set when the heading itself is animated by a parent timeline. */
  reveal?: boolean;
};

/**
 * Editorial section header: gold eyebrow hairline (with a Forge UI
 * shimmer sweep), oversized display title rising word-by-word via
 * Vengeance UI's stagger text, optional supporting copy.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  id,
  className,
  reveal = true
}: HeadingProps) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <p
        className={cn(
          'eyebrow',
          align === 'center' && 'justify-center'
        )}
        data-reveal={reveal ? 'up' : undefined}
      >
        <TextShimmer
          as="span"
          duration={2.6}
          repeatDelay={4}
          className="[--base-color:#d4a84f] [--base-gradient-color:#fdf0d5]"
        >
          {eyebrow}
        </TextShimmer>
      </p>
      <Tag
        id={id}
        className="mt-5 text-[clamp(1.9rem,4.5vw,3.5rem)] leading-[1.05] font-semibold uppercase"
      >
        <TextAnimation delay={0.05}>{title}</TextAnimation>
      </Tag>
      {description ? (
        <p
          className="mt-5 text-base leading-relaxed text-ivory-dim md:text-lg"
          data-reveal={reveal ? 'up' : undefined}
          data-reveal-delay="0.1"
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
