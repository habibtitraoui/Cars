'use client';

import {useLocale} from 'next-intl';
import {useRouter} from 'next/navigation';
import {usePathname} from '@/i18n/navigation';
import Lenis from 'lenis';
import {
  useCallback,
  useEffect,
  useRef,
  type ReactNode
} from 'react';
import {entrance} from '@/lib/entrance';
import {gsap, ScrollTrigger, prefersReducedMotion} from '@/lib/animation/gsap';
import {registerScrollController} from '@/lib/scroll';
import {cn} from '@/lib/utils';

type Phase = 'idle' | 'covering' | 'covered' | 'uncovering';

type RevealVariant = 'up' | 'fade' | 'scale' | 'left' | 'right';

interface MotionApi {
  ensureCovered: () => Promise<void>;
  playUncover: () => Promise<void>;
  killReveals: () => void;
  initReveals: () => void;
  resetScroll: () => void;
  focusMain: () => void;
  lenis: Lenis | null;
}

/**
 * Owns every cross-cutting motion concern:
 * — Lenis smooth scrolling wired into the GSAP ticker
 * — ScrollTrigger reveal choreography (`data-reveal` attributes)
 * — Cinematic page-transition curtain with an intercepted link clicks
 * — Scroll/focus management on navigation
 * All animation lifecycles are cleaned up on unmount.
 */
export function MotionProvider({children}: {children: ReactNode}) {
  const pathname = usePathname(); // locale-unprefixed, e.g. `/inventory`
  const locale = useLocale();
  const router = useRouter();
  const curtainRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLSpanElement>(null);

  const phaseRef = useRef<Phase>('idle');
  const coverPromiseRef = useRef<Promise<void> | null>(null);
  const uncoverPromiseRef = useRef<Promise<void> | null>(null);
  const revealTriggersRef = useRef<ScrollTrigger[]>([]);
  const lenisRef = useRef<Lenis | null>(null);
  const routeRef = useRef({pathname, locale});
  const apiRef = useRef<MotionApi | null>(null);
  const mountedRef = useRef(false);

  /* ------------------------------------------------------------------ */
  /* Curtain primitives                                                  */
  /* ------------------------------------------------------------------ */

  const playCover = useCallback((): Promise<void> => {
    const curtain = curtainRef.current;
    const mark = markRef.current;
    if (!curtain) return Promise.resolve();

    return new Promise<void>((resolve) => {
      phaseRef.current = 'covering';
      entrance.reset();
      lenisRef.current?.stop();

      gsap
        .timeline({
          onComplete: () => {
            phaseRef.current = 'covered';
            resolve();
          }
        })
        .to(curtain, {yPercent: 0, duration: 0.42, ease: 'power4.inOut'})
        .to(mark, {opacity: 1, duration: 0.28, ease: 'power2.out'}, '-=0.18');
    });
  }, []);

  const playUncover = useCallback((): Promise<void> => {
    const curtain = curtainRef.current;
    const mark = markRef.current;
    if (!curtain || phaseRef.current === 'idle') return Promise.resolve();
    if (phaseRef.current === 'uncovering' && uncoverPromiseRef.current) {
      return uncoverPromiseRef.current;
    }

    return new Promise<void>((resolve) => {
      phaseRef.current = 'uncovering';
      const promise = new Promise<void>((innerResolve) => {
        gsap
          .timeline({
            onComplete: () => {
              // Park the curtain below the viewport for the next transition.
              gsap.set(curtain, {yPercent: 100});
              gsap.set(mark, {opacity: 0});
              phaseRef.current = 'idle';
              lenisRef.current?.start();
              innerResolve();
              resolve();
            }
          })
          .to(mark, {opacity: 0, duration: 0.22, ease: 'power2.in'})
          .to(
            curtain,
            {yPercent: -100, duration: 0.55, ease: 'power4.inOut'},
            '-=0.08'
          );
      });
      uncoverPromiseRef.current = promise;
      void promise.then(() => {
        uncoverPromiseRef.current = null;
      });
    });
  }, []);

  const startCover = useCallback((): Promise<void> => {
    const promise = playCover();
    coverPromiseRef.current = promise;
    void promise.then(() => {
      coverPromiseRef.current = null;
    });
    return promise;
  }, [playCover]);

  const ensureCovered = useCallback((): Promise<void> => {
    const phase = phaseRef.current;
    if (phase === 'covered') return Promise.resolve();
    if (phase === 'covering' && coverPromiseRef.current) {
      return coverPromiseRef.current;
    }
    if (phase === 'uncovering' && uncoverPromiseRef.current) {
      // Wait for the curtain to finish parking, then cover again.
      return uncoverPromiseRef.current.then(() =>
        phaseRef.current === 'idle' ? startCover() : Promise.resolve()
      );
    }
    return startCover();
  }, [startCover]);

  /* ------------------------------------------------------------------ */
  /* Reveals                                                             */
  /* ------------------------------------------------------------------ */

  const initReveals = useCallback(() => {
    const elements = gsap.utils.toArray<HTMLElement>(
      '[data-reveal]:not([data-revealed])'
    );

    elements.forEach((element) => {
      if (element.dataset.revealed) return;

      const variant = (element.dataset.reveal || 'up') as RevealVariant;
      const delay = Number(element.dataset.revealDelay || 0);

      const from: gsap.TweenVars = {opacity: 0};
      if (variant === 'up') from.y = 56;
      if (variant === 'left') from.x = -48;
      if (variant === 'right') from.x = 48;
      if (variant === 'scale') {
        from.scale = 0.94;
        from.y = 24;
      }
      gsap.set(element, from);

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(element, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 1.05,
            delay,
            ease: 'power3.out',
            overwrite: true,
            onComplete: () => {
              element.dataset.revealed = '1';
              gsap.set(element, {clearProps: 'willChange'});
            }
          });
        }
      });
      revealTriggersRef.current.push(trigger);
    });
  }, []);

  const killReveals = useCallback(() => {
    revealTriggersRef.current.forEach((trigger) => trigger.kill());
    revealTriggersRef.current = [];
  }, []);

  const resetScroll = useCallback(() => {
    lenisRef.current?.scrollTo(0, {immediate: true});
    window.scrollTo(0, 0);
  }, []);

  const focusMain = useCallback(() => {
    const main = document.getElementById('main-content');
    main?.focus({preventScroll: true});
  }, []);

  /* ------------------------------------------------------------------ */
  /* Mount: Lenis, ticker, reveals, link interception                    */
  /* ------------------------------------------------------------------ */

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let raf: ((time: number) => void) | null = null;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (!reduced) {
      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
        autoRaf: false
      });
      lenis.on('scroll', ScrollTrigger.update);
      raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      lenisRef.current = lenis;
      registerScrollController({
        scrollTop: (immediate) => lenis.scrollTo(0, {immediate})
      });
    } else {
      registerScrollController({
        scrollTop: () => window.scrollTo({top: 0})
      });
    }

    apiRef.current = {
      ensureCovered,
      playUncover,
      killReveals,
      initReveals,
      resetScroll,
      focusMain,
      lenis: lenisRef.current
    };

    // Reduced-motion visitors never get hidden reveals — leave them visible.
    if (!reduced) {
      initReveals();
    }

    // Recalculate trigger positions once fonts have swapped in.
    document.fonts?.ready.then(() => ScrollTrigger.refresh()).catch(() => {});

    /* --- Intercept internal link clicks for the curtain transition --- */
    const handleClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.defaultPrevented) return; // the anchor already handled it
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }
      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a'
      ) as HTMLAnchorElement | null;
      if (!anchor || anchor.dataset.noTransition !== undefined) return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if (anchor.target && anchor.target !== '_self') return;

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;

      // Preserve the query string on language switches.
      if (anchor.dataset.preserveSearch !== undefined) {
        url.search = window.location.search;
      }

      event.preventDefault();

      const target = `${url.pathname}${url.search}${url.hash}`;
      const current = `${window.location.pathname}${window.location.search}`;
      if (target === current) return;

      if (prefersReducedMotion() || !curtainRef.current) {
        router.push(target);
        return;
      }
      if (phaseRef.current !== 'idle') return;

      void ensureCovered().then(() => {
        router.push(target);
        // Watchdog: if navigation stalls, never leave the curtain up.
        window.setTimeout(() => {
          if (phaseRef.current === 'covered') {
            entrance.fire();
            void playUncover();
          }
        }, 4000);
      });
    };

    /* --- Back/forward: start covering immediately to mask the swap --- */
    const handlePopState = () => {
      if (prefersReducedMotion() || !curtainRef.current) return;
      if (phaseRef.current !== 'idle') return;
      void ensureCovered();
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handlePopState);
      killReveals();
      if (raf) gsap.ticker.remove(raf);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      apiRef.current = null;
      registerScrollController({
        scrollTop: (immediate = false) =>
          window.scrollTo({top: 0, behavior: immediate ? 'auto' : 'auto'})
      });
    };
  }, [
    ensureCovered,
    playUncover,
    killReveals,
    initReveals,
    resetScroll,
    focusMain,
    router
  ]);

  /* ------------------------------------------------------------------ */
  /* Route changes                                                       */
  /* ------------------------------------------------------------------ */

  useEffect(() => {
    const previous = routeRef.current;
    const pathChanged = previous.pathname !== pathname;
    const localeChanged = previous.locale !== locale;
    routeRef.current = {pathname, locale};

    if (!mountedRef.current) {
      mountedRef.current = true;
      return;
    }
    if (!pathChanged && !localeChanged) return;

    const api = apiRef.current;
    if (!api) return;

    const reduced = prefersReducedMotion();

    if (!pathChanged) {
      // Language switch on the same page: keep scroll, refresh triggers.
      if (!reduced) api.initReveals();
      ScrollTrigger.refresh();
      api.focusMain();
      return;
    }

    if (reduced || !curtainRef.current) {
      api.resetScroll();
      api.killReveals();
      if (!reduced) api.initReveals();
      ScrollTrigger.refresh();
      api.focusMain();
      entrance.fire();
      return;
    }

    void api.ensureCovered().then(() => {
      api.resetScroll();
      api.killReveals();
      api.initReveals();
      ScrollTrigger.refresh();
      api.focusMain();
      entrance.fire();
      void api.playUncover();
    });
  }, [pathname, locale]);

  return (
    <>
      {children}
      {/* Page-transition curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className={cn(
          'pointer-events-none fixed inset-0 z-[100] translate-y-full',
          'bg-midnight'
        )}
      >
        <span
          className={cn(
            'absolute inset-x-0 top-0 h-px',
            'bg-gradient-to-r from-transparent via-gold to-transparent'
          )}
        />
        <span
          ref={markRef}
          className="absolute inset-0 flex items-center justify-center text-[0.65rem] font-medium tracking-[0.55em] text-gold opacity-0"
        >
          OBSIDIAN
        </span>
      </div>
    </>
  );
}
