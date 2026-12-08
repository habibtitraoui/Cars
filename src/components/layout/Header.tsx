'use client';

import {useLocale, useTranslations} from 'next-intl';
import {AnimatePresence, motion} from 'framer-motion';
import {Link, usePathname} from '@/i18n/navigation';
import {routing} from '@/i18n/routing';
import {Button} from '@/components/ui/Button';
import {cn} from '@/lib/utils';
import {useEffect, useRef, useState} from 'react';

const NAV_ITEMS = [
  {key: 'home', href: '/'},
  {key: 'inventory', href: '/inventory'},
  {key: 'about', href: '/about'},
  {key: 'showroom', href: '/showroom'},
  {key: 'contact', href: '/contact'}
] as const;

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Fixed navigation: transparent over the hero, solid once scrolled,
 * auto-hides on scroll-down / reveals on scroll-up, full-screen
 * animated menu on mobile, and locale switching that preserves the
 * current page (including its query string).
 */
export function Header() {
  const t = useTranslations('Nav');
  const pathname = usePathname();
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  /* Scroll state ------------------------------------------------------ */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (!menuOpenRef.current) {
        if (y > lastY && y > 160) {
          setHidden(true);
        } else if (y < lastY - 4 || y < 160) {
          setHidden(false);
        }
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Mobile menu: lock scroll, Escape/back closes, focus handling ----- */
  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onPopState = () => setMenuOpen(false);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('popstate', onPopState);

    return () => {
      document.documentElement.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('popstate', onPopState);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-[60]',
          'transition-[transform,background-color,border-color] duration-500 ease-luxe',
          hidden && !menuOpen && '-translate-y-full',
          scrolled || menuOpen
            ? 'border-b border-hairline/70 bg-midnight/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 md:h-20">
          {/* Wordmark */}
          <Link
            href="/"
            className="group flex items-baseline gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:gap-2"
          >
            <span
              className="font-display text-sm font-semibold tracking-[0.34em] text-ivory transition-colors duration-300 group-hover:text-gold md:text-base"
              dir="ltr"
            >
              OBSIDIAN
            </span>
            <span className="h-1.5 w-1.5 shrink-0 bg-gold" aria-hidden="true" />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label={t('menu')} className="hidden md:block">
            <ul className="flex items-center gap-8 lg:gap-10">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'relative py-2 font-body text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300',
                      isActive(item.href)
                        ? 'text-gold'
                        : 'text-ivory-dim hover:text-ivory'
                    )}
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 md:gap-6">
            {/* Locale switch — preserves path + query */}
            <div
              role="group"
              aria-label={t('language')}
              className="hidden items-center gap-1 sm:flex"
              dir="ltr"
            >
              {routing.locales.map((code) => (
                <Link
                  key={code}
                  href={pathname}
                  locale={code}
                  data-preserve-search
                  lang={code}
                  hrefLang={code}
                  aria-current={locale === code ? 'true' : undefined}
                  className={cn(
                    'px-1.5 py-1 font-body text-[0.65rem] font-medium tracking-[0.16em] uppercase transition-colors duration-300',
                    locale === code
                      ? 'text-gold'
                      : 'text-ivory-faint hover:text-ivory'
                  )}
                >
                  {code}
                </Link>
              ))}
            </div>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-hairline sm:block"
            />

            <span className="hidden lg:inline-flex">
              <Button href="/contact" variant="outline" size="md">
                {t('bookViewing')}
              </Button>
            </span>

            {/* Mobile burger */}
            <button
              ref={burgerRef}
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              aria-label={menuOpen ? t('close') : t('openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
              className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            >
              <span
                className={cn(
                  'block h-px w-6 bg-ivory transition-all duration-400 ease-luxe',
                  menuOpen && 'translate-y-[3.5px] rotate-45'
                )}
              />
              <span
                className={cn(
                  'block h-px w-6 bg-ivory transition-all duration-400 ease-luxe',
                  menuOpen && '-translate-y-[3.5px] -rotate-45'
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t('menu')}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.3, ease: EASE}}
            className="fixed inset-0 z-[55] flex flex-col bg-midnight pt-24 pb-10 md:hidden"
          >
            <nav aria-label={t('menu')} className="shell flex-1 overflow-y-auto">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.key}
                    initial={{y: 28, opacity: 0}}
                    animate={{y: 0, opacity: 1}}
                    transition={{
                      delay: 0.06 + index * 0.06,
                      duration: 0.55,
                      ease: EASE
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'block py-2.5 font-display text-[clamp(2rem,10vw,3rem)] font-semibold uppercase transition-colors duration-300',
                        isActive(item.href) ? 'text-gold' : 'text-ivory'
                      )}
                    >
                      {t(item.key)}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <motion.div
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: 0.4, duration: 0.5, ease: EASE}}
              className="shell mt-8 space-y-6 border-t border-hairline pt-6"
            >
              <div
                role="group"
                aria-label={t('language')}
                className="flex items-center gap-3"
                dir="ltr"
              >
                {routing.locales.map((code) => (
                  <Link
                    key={code}
                    href={pathname}
                    locale={code}
                    data-preserve-search
                    lang={code}
                    hrefLang={code}
                    aria-current={locale === code ? 'true' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      'px-2 py-1.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors',
                      locale === code
                        ? 'text-gold'
                        : 'text-ivory-faint hover:text-ivory'
                    )}
                  >
                    {code}
                  </Link>
                ))}
              </div>

              <Button
                href="/contact"
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                {t('bookViewing')}
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
