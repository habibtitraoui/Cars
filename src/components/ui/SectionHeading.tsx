import {cn} from '@/lib/utils';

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
 * Editorial section header: gold eyebrow hairline, oversized display title,
 * optional supporting copy.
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
      data-reveal={reveal ? 'up' : undefined}
    >
      <p
        className={cn(
          'eyebrow',
          align === 'center' && 'justify-center'
        )}
      >
        {eyebrow}
      </p>
      <Tag
        id={id}
        className="mt-5 text-[clamp(1.9rem,4.5vw,3.5rem)] leading-[1.05] font-semibold uppercase"
      >
        {title}
      </Tag>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-ivory-dim md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
