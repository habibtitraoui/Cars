'use client';

import {useLocale, useTranslations} from 'next-intl';
import {AnimatePresence, motion} from 'framer-motion';
import {usePathname, Link} from '@/i18n/navigation';
import {routing} from '@/i18n/routing';
import {useEffect, useRef, useState} from 'react';
import {cn} from '@/lib/utils';

const NAV_ITEMS = [
  {key: 'home', href: '/'},
  {key: 'inventory', href: '/inventory'},
  {key: 'about', href: '/about'},
  {key: 'showroom', href: '/showroom'},
  {key: 'contact', href: '/contact'}
] as const;
const EASE = [0.16, 1, 0.3, 1] as const;

/** Cinematic, transparent navigation with localized routing and search. */
export function Header() {
  const t = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuDialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, {passive: true});
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const before = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const focusable = () => Array.from(
      menuDialogRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []
    );
    focusable()[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.documentElement.style.overflow = before;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <header className={cn('obsidian-header fixed inset-x-0 top-0 z-[60] transition-colors duration-500', scrolled && 'obsidian-header-scrolled')}>
        <div className="obsidian-header-inner">
          <div className="obsidian-header-left">
            <button
              type="button"
              aria-expanded={searchOpen}
              aria-label={t('search')}
              onClick={() => setSearchOpen((open) => !open)}
              className="header-search-trigger"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.35"/><path d="m15.5 15.5 4.2 4.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round"/></svg>
              <span>{t('search')}</span>
            </button>
            <nav aria-label={t('menu')} className="header-primary-nav">
              <Link href="/inventory">{t('models')}</Link>
              <Link href="/about">{t('design')}</Link>
            </nav>
          </div>

          <Link href="/" className="obsidian-wordmark" aria-label="OBSIDIAN home" dir="ltr">
            <span>OBSIDIAN</span><i aria-hidden="true" />
          </Link>

          <div className="obsidian-header-actions">
            <Link href="/inventory/aurelia-gt" className="configure-link">{t('configure')}<span aria-hidden="true">↗</span></Link>
            <button
              ref={menuButtonRef}
              type="button"
              className={cn('menu-trigger', menuOpen && 'menu-trigger-open')}
              aria-expanded={menuOpen}
              aria-haspopup="dialog"
              aria-controls="obsidian-menu"
              aria-label={menuOpen ? t('close') : t('openMenu')}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span /><span /><b>{menuOpen ? t('close') : t('menu')}</b>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.form
              action={`/${locale}/inventory`}
              method="get"
              initial={{opacity: 0, y: -8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.25}}
              className="header-search-panel"
              onSubmit={() => setSearchOpen(false)}
            >
              <label htmlFor="header-search-input">{t('search')}</label>
              <input ref={searchRef} id="header-search-input" name="search" type="search" placeholder={t('searchPlaceholder')} />
              <button type="submit" aria-label={t('search')}>↗</button>
            </motion.form>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuDialogRef}
            id="obsidian-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t('menu')}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.28, ease: EASE}}
            className="obsidian-menu-overlay"
          >
            <div className="obsidian-menu-content">
              <p className="eyebrow">OBSIDIAN · ALGIERS</p>
              <nav aria-label={t('menu')}>
                {NAV_ITEMS.map((item, index) => (
                  <motion.div key={item.key} initial={{opacity: 0, y: 22}} animate={{opacity: 1, y: 0}} transition={{delay: index * 0.055, duration: 0.48, ease: EASE}}>
                    <Link href={item.href} aria-current={isActive(item.href) ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                      <span>0{index + 1}</span>{t(item.key)}<i aria-hidden="true">↗</i>
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="obsidian-menu-bottom">
                <div role="group" aria-label={t('language')} dir="ltr" className="header-languages">
                  {routing.locales.map((code) => (
                    <Link key={code} href={pathname} locale={code} lang={code} hrefLang={code} data-preserve-search aria-current={locale === code ? 'true' : undefined} onClick={() => setMenuOpen(false)}>
                      {code}
                    </Link>
                  ))}
                </div>
                <p>{t('menuNote')}</p>
              </div>
            </div>
            <button className="obsidian-menu-close" type="button" onClick={() => setMenuOpen(false)} aria-label={t('close')}>×</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
