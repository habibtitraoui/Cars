import {Link} from '@/i18n/navigation';
import {cn} from '@/lib/utils';
import {ButtonShine} from '@/components/ui/button-shine';
import type {ComponentProps} from 'react';

type Variant = 'gold' | 'outline' | 'ghost' | 'dark';

const base =
  'group relative inline-flex items-center justify-center gap-3 font-body text-[0.75rem] font-medium uppercase tracking-[0.22em] transition-all duration-500 ease-luxe focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold select-none';

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-midnight hover:bg-gold-light active:bg-gold-deep px-7 py-4',
  outline:
    'border border-gold/45 text-gold hover:border-gold hover:bg-gold hover:text-midnight px-7 py-4',
  dark: 'border border-hairline bg-graphite text-ivory hover:border-gold/60 hover:text-gold px-7 py-4',
  ghost: 'text-ivory-dim hover:text-gold px-0 py-0'
};

const sizes = {
  md: '',
  lg: 'text-[0.8125rem] tracking-[0.26em] px-9 py-5'
} as const;

type CommonProps = {
  variant?: Variant;
  size?: keyof typeof sizes;
  className?: string;
  children: React.ReactNode;
};

type LinkProps = CommonProps &
  Omit<ComponentProps<typeof Link>, 'className' | 'children'> & {
    href: ComponentProps<typeof Link>['href'];
  };

type ButtonProps = CommonProps &
  Omit<React.ComponentProps<'button'>, 'className' | 'children'> & {
    href?: undefined;
  };

export function buttonClassName(
  variant: Variant = 'gold',
  size: keyof typeof sizes = 'md',
  className?: string
): string {
  return cn(base, variants[variant], sizes[size], className);
}

export function Button(props: LinkProps | ButtonProps) {
  const {variant = 'gold', size = 'md', className, children, ...rest} = props;

  if ('href' in props && props.href !== undefined) {
    const {href, ...linkRest} = rest as Omit<
      ComponentProps<typeof Link>,
      'className' | 'children'
    >;
    return (
      <Link href={href} className={buttonClassName(variant, size, className)} {...linkRest}>
        <ButtonShine>{children}</ButtonShine>
        <ArrowGlyph />
      </Link>
    );
  }

  const {type = 'button', ...buttonRest} = rest as React.ComponentProps<'button'>;
  return (
    <button type={type} className={buttonClassName(variant, size, className)} {...buttonRest}>
      <ButtonShine>{children}</ButtonShine>
      <ArrowGlyph />
    </button>
  );
}

/** Champagne hairline arrow that nudges right (or left in RTL) on hover. */
function ArrowGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="relative z-10 h-3.5 w-3.5 shrink-0 rtl:-scale-x-100"
    >
      <path
        d="M4 12h15m0 0-5.5-5.5M19 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-transform duration-500 ease-luxe group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
      />
    </svg>
  );
}
