'use client';

import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {useLayoutEffect, useRef} from 'react';
import {gsap, prefersReducedMotion} from '@/lib/animation/gsap';

export type GalleryItem = {
  image: string;
  title: string;
  subtitle: string;
};

type Props = {
  items: GalleryItem[];
};

/**
 * Pinned horizontal gallery — vertical scrolling drives the track sideways
 * via ScrollTrigger. Reduced-motion visitors get a native horizontal
 * scroll strip instead of the pin.
 */
export function HorizontalGallery({items}: Props) {
  const t = useTranslations('Gallery');
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const isRtl = document.documentElement.dir === 'rtl';

      const tween = gsap.to(track, {
        x: () => {
          const distance = Math.max(0, track.scrollWidth - window.innerWidth);
          return isRtl ? distance : -distance;
        },
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => {
            const distance = Math.max(0, track.scrollWidth - window.innerWidth);
            return `+=${distance}`;
          },
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, section);

    return () => ctx.revert();
  }, [items.length]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-midnight-soft py-20"
      aria-labelledby="gallery-title"
    >
      <div className="shell mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div data-reveal="up">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2
            id="gallery-title"
            className="mt-5 text-[clamp(1.9rem,4.5vw,3.5rem)] leading-[1.05] font-semibold uppercase"
          >
            {t('title')}
          </h2>
        </div>
        <p
          data-reveal="up"
          data-reveal-delay="0.12"
          className="flex items-center gap-3 text-[0.65rem] tracking-[0.28em] text-ivory-faint uppercase"
        >
          <span aria-hidden="true" className="h-px w-10 bg-gold" />
          {t('hint')}
        </p>
      </div>

      <div className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-[var(--spacing-gutter)] will-change-transform motion-reduce:overflow-x-auto motion-reduce:w-auto"
        >
          {items.map((item, index) => (
            <figure
              key={`${item.image}-${index}`}
              className="group relative aspect-[16/10] w-[80vw] shrink-0 overflow-hidden bg-graphite sm:w-[62vw] lg:w-[46vw]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 62vw, 46vw"
                className="object-cover transition-transform duration-[1.4s] ease-luxe group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-midnight/85 via-midnight/10 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
                <div>
                  <p className="text-[0.6rem] tracking-[0.3em] text-gold uppercase" dir="ltr">
                    {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </p>
                  <p className="mt-2 font-display text-lg font-semibold text-ivory md:text-2xl" dir="ltr">
                    {item.title}
                  </p>
                  <p className="mt-1 text-sm text-ivory-dim">{item.subtitle}</p>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden h-11 w-11 items-center justify-center border border-gold/50 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-midnight md:flex"
                >
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rtl:-scale-x-100">
                    <path
                      d="M5 12h13m0 0-5-5m5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
