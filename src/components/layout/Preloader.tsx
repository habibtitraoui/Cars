'use client';

import {useTranslations} from 'next-intl';
import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {entrance} from '@/lib/entrance';
import {gsap, prefersReducedMotion} from '@/lib/animation/gsap';
import {cn} from '@/lib/utils';

const WORDMARK = ['O', 'B', 'S', 'I', 'D', 'I', 'A', 'N'];
const STORAGE_KEY = 'obsidian-intro-seen';

/**
 * Cinematic preloader — shown once per session on the first full page load.
 * Fires the shared `entrance` signal so the hero choreography begins
 * exactly as the curtain lifts.
 */
export function Preloader() {
  const t = useTranslations('Preloader');
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);
  const [hidden, setHidden] = useState(false);

  const complete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* storage unavailable — still works, just replays next visit */
    }
    entrance.fire();
    setHidden(true);
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      seen = false;
    }

    if (seen || prefersReducedMotion()) {
      entrance.fire();
      // Syncs once with sessionStorage — an external store — before paint.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHidden(true);
      return;
    }

    const ctx = gsap.context(() => {
      const counter = {value: 0};
      const letters = wordRef.current?.querySelectorAll('[data-letter]') ?? [];

      gsap.set(letters, {yPercent: 115});
      gsap.set(lineRef.current, {scaleX: 0});

      const timeline = gsap.timeline({
        onComplete: complete
      });

      timeline
        .to(letters, {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.045
        })
        .to(
          counter,
          {
            value: 100,
            duration: 1.7,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = String(
                  Math.round(counter.value)
                );
              }
            }
          },
          0.1
        )
        .to(
          lineRef.current,
          {scaleX: 1, duration: 1.7, ease: 'power2.inOut'},
          0.1
        )
        // Release the entrance signal as the curtain starts lifting so the
        // hero choreography plays underneath it.
        .call(() => entrance.fire())
        .to(root, {yPercent: -100, duration: 0.85, ease: 'power4.inOut'}, '+=0.15');

      // Safety net — never trap the visitor behind the curtain.
      const watchdog = window.setTimeout(complete, 6000);
      return () => window.clearTimeout(watchdog);
    }, root);

    return () => ctx.revert();
  }, []);

  // Extra guard for contexts where layout effects are skipped.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!completedRef.current) complete();
    }, 7000);
    return () => window.clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={cn(
        'fixed inset-0 z-[110] flex flex-col items-center justify-center',
        'bg-midnight'
      )}
    >
      <div ref={wordRef} className="flex overflow-hidden" dir="ltr">
        {WORDMARK.map((letter, index) => (
          <span
            key={`${letter}-${index}`}
            data-letter
            className="inline-block font-display text-[clamp(2rem,8vw,3.5rem)] font-semibold leading-none tracking-[0.18em] text-ivory"
          >
            {letter}
          </span>
        ))}
      </div>

      <div className="mt-8 h-px w-40 bg-hairline" dir="ltr">
        <span
          ref={lineRef}
          className="block h-px w-full origin-left scale-x-0 bg-gold"
        />
      </div>

      <div
        className="mt-5 flex items-baseline gap-1.5 font-body text-[0.65rem] tracking-[0.3em] text-ivory-faint uppercase"
        dir="ltr"
      >
        <span ref={counterRef}>0</span>
        <span>%</span>
      </div>

      <p className="mt-10 max-w-xs text-center text-[0.7rem] tracking-[0.28em] text-gold uppercase">
        {t('tagline')}
        <span className="mx-2 text-hairline">·</span>
        {t('location')}
      </p>
    </div>
  );
}
