'use client';

import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {useLayoutEffect, useRef} from 'react';
import {Button} from '@/components/ui/Button';
import {entrance} from '@/lib/entrance';
import {gsap, prefersReducedMotion} from '@/lib/animation/gsap';
import {cn} from '@/lib/utils';

/**
 * Full-screen cinematic hero: masked typography reveal, image scale-in
 * and a scrubbed parallax drift — all sequenced off the shared
 * `entrance` signal so it plays exactly when the curtain lifts.
 */
export function Hero() {
  const t = useTranslations('Hero');
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>('[data-hero-line]');
      const image = imageWrapRef.current;
      const rest = gsap.utils.toArray<HTMLElement>('[data-hero-fade]');

      if (reduced) {
        gsap.set([lines, rest, image], {clearProps: 'all'});
        return;
      }

      gsap.set(lines, {yPercent: 115});
      gsap.set(rest, {opacity: 0, y: 26});
      if (image) gsap.set(image, {scale: 1.16, opacity: 0.4});

      const play = () => {
        if (playedRef.current) return;
        playedRef.current = true;

        const timeline = gsap.timeline();
        timeline
          .to(image, {
            scale: 1,
            opacity: 1,
            duration: 2.1,
            ease: 'power3.out'
          })
          .to(
            lines,
            {
              yPercent: 0,
              duration: 1.15,
              ease: 'power4.out',
              stagger: 0.13
            },
            0.35
          )
          .to(
            rest,
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: 'power3.out',
              stagger: 0.09
            },
            0.75
          );
      };

      // Wait for the preloader / page-transition curtain to lift.
      const unsubscribe = entrance.subscribe(play);

      // Subtle scroll parallax on the backdrop.
      if (image) {
        gsap.to(image, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      return () => unsubscribe();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden"
      aria-label={t('featured')}
    >
      {/* Backdrop */}
      <div ref={imageWrapRef} className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/45 to-midnight/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/80 via-transparent to-transparent rtl:bg-gradient-to-l" />
      </div>

      {/* Content */}
      <div className="shell relative z-10 pt-32 pb-24 md:pb-28">
        <p
          data-hero-fade
          className="eyebrow"
        >
          {t('eyebrow')}
        </p>

        <h1 className="mt-6 text-[clamp(1.9rem,8.5vw,9rem)] leading-[0.94] font-semibold uppercase">
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-hero-line className="block will-change-transform">
              {t('titleLine1')}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span data-hero-line className="block text-gold will-change-transform">
              {t('titleLine2')}
            </span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p
            data-hero-fade
            className="max-w-lg text-base leading-relaxed text-ivory-dim md:text-lg"
          >
            {t('subtitle')}
          </p>

          <div data-hero-fade className="flex flex-wrap items-center gap-4">
            <Button href="/inventory" variant="gold" size="lg">
              {t('ctaPrimary')}
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              {t('ctaSecondary')}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        data-hero-fade
        aria-hidden="true"
        className={cn(
          'absolute bottom-0 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex'
        )}
      >
        <span className="text-[0.6rem] tracking-[0.3em] text-ivory-faint uppercase">
          {t('scroll')}
        </span>
        <span className="relative block h-14 w-px overflow-hidden bg-hairline">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-cue bg-gold motion-reduce:animate-none" />
        </span>
      </div>
    </section>
  );
}
