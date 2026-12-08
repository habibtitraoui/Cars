import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {showroom} from '@/data/showroom';
import {BackToTop} from './BackToTop';
import {cn} from '@/lib/utils';
import ShimmerText from '@/components/ui/shimmer-text';

const NAV_ITEMS = [
  {key: 'home', href: '/'},
  {key: 'inventory', href: '/inventory'},
  {key: 'about', href: '/about'},
  {key: 'showroom', href: '/showroom'},
  {key: 'contact', href: '/contact'}
] as const;

const SOCIAL_ICONS: Record<string, React.ReactNode> = {
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" />
    </svg>
  ),
  LinkedIn: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.5 10.5V17M7.5 7.6v.1M11 17v-3.6c0-1.5.9-2.4 2.2-2.4s2.3.9 2.3 2.4V17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
};

const headingClass =
  'font-body text-[0.68rem] font-medium uppercase tracking-[0.3em] text-gold';
const linkClass =
  'text-sm text-ivory-dim transition-colors duration-300 hover:text-ivory';

export async function Footer() {
  const t = await getTranslations('Footer');
  const tNav = await getTranslations('Nav');
  const tShowroom = await getTranslations('Showroom');

  return (
    <footer className="site-footer border-t border-hairline bg-midnight-soft">
      <div className="shell grid gap-12 py-16 md:grid-cols-12 md:py-20">
        {/* Brand */}
        <div className="md:col-span-5">
          <Link
            href="/"
            className="inline-flex items-baseline gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {/* Uilora — perpetual champagne glint across the wordmark */}
            <ShimmerText
              text="OBSIDIAN"
              color="#d4a84f"
              className="font-display text-lg font-semibold tracking-[0.34em]"
            />
            <span className="h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory-faint">
            {t('tagline')}
          </p>
          <ul className="mt-7 flex items-center gap-3">
            {showroom.social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-10 w-10 items-center justify-center border border-hairline text-ivory-dim transition-all duration-300 hover:border-gold/60 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                >
                  {SOCIAL_ICONS[item.label]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigate */}
        <nav aria-label={tNav('menu')} className="md:col-span-3">
          <h2 className={headingClass}>{t('nav')}</h2>
          <ul className="mt-6 space-y-3.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className={linkClass}>
                  {tNav(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Visit */}
        <div className="md:col-span-4">
          <h2 className={headingClass}>{t('visit')}</h2>
          <address className="mt-6 space-y-3.5 text-sm not-italic">
            <p className="leading-relaxed text-ivory-dim">
              {tShowroom('location.address')}
            </p>
            <p className="text-ivory-faint">
              {tShowroom('location.hours')}
            </p>
            <p>
              <a
                href={showroom.phoneHref}
                className={cn(linkClass, 'block')}
                dir="ltr"
              >
                {showroom.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${showroom.email}`} className={cn(linkClass, 'block')} dir="ltr">
                {showroom.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-hairline/70">
        <div className="shell flex flex-col items-start justify-between gap-4 py-6 text-[0.68rem] tracking-[0.14em] text-ivory-faint uppercase sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} OBSIDIAN · {t('rights')}
          </p>
          <p className="text-ivory-faint/80">{t('crafted')}</p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
