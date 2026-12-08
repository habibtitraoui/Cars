'use client';

import Image from 'next/image';
import {useLocale, useTranslations} from 'next-intl';
import {useLayoutEffect, useRef} from 'react';
import {Link} from '@/i18n/navigation';
import {gsap, ScrollTrigger, prefersReducedMotion} from '@/lib/animation/gsap';

/** Opening chapter: headlight reveal and measured design callouts, scrubbed by scroll. */
export function Hero() {
  const t = useTranslations('Hero');
  const copy = useTranslations('Showcase');
  const locale = useLocale();
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLDivElement>(null);
  const lineOneRef = useRef<SVGPathElement>(null);
  const lineTwoRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    const image = imageRef.current;
    const shadow = shadowRef.current;
    const beam = beamRef.current;
    const title = titleRef.current;
    const callouts = calloutsRef.current;
    const lineOne = lineOneRef.current;
    const lineTwo = lineTwoRef.current;
    if (!section || !frame || !image || !shadow || !beam || !title || !callouts || !lineOne || !lineTwo) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([image, shadow, beam, title, callouts, lineOne, lineTwo], {clearProps: 'all'});
        return;
      }
      const paths = [lineOne, lineTwo];
      paths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {strokeDasharray: length, strokeDashoffset: length});
      });
      gsap.set(image, {scale: 1.1});
      gsap.set(shadow, {opacity: 0.76});
      gsap.set(beam, {opacity: 0});
      gsap.set(title, {y: 16});
      gsap.set(callouts, {opacity: 0});

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          pin: frame,
          pinSpacing: true,
          invalidateOnRefresh: true
        }
      });
      timeline
        .to(shadow, {opacity: 0.22, duration: 1, ease: 'none'}, 0)
        .to(beam, {opacity: 0.92, duration: 0.5, ease: 'power2.out'}, 0.13)
        .to(image, {scale: 1, duration: 1.3, ease: 'none'}, 0)
        .to(title, {opacity: 1, y: 0, duration: 0.45, ease: 'power2.out'}, 0.25)
        .to(callouts, {opacity: 1, duration: 0.3}, 0.55)
        .to(paths, {strokeDashoffset: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out'}, 0.58);

      return () => ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === section) trigger.kill();
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="reveal-scene-scroll" aria-label={t('featured')} data-cinematic-stage="1">
      <div ref={frameRef} className="reveal-scene-frame" style={{position: 'relative', height: '100svh'}}>
        <div className="reveal-scene-backdrop" aria-hidden="true">
          <div ref={imageRef} className="reveal-scene-image" style={{position: 'absolute', inset: 0}}>
            <Image src="/images/vehicles/aurelia-gt.jpg" alt="" fill priority sizes="100vw" quality={75} className="object-cover object-[center_56%]" />
          </div>
          <div className="reveal-scene-vignette" />
          <div ref={shadowRef} className="reveal-scene-blackout" />
          <div ref={beamRef} className="reveal-scene-headlight" />
          <div className="reveal-scene-rim" />
        </div>

        <div className="reveal-scene-heading" ref={titleRef}>
          <p className="showcase-kicker"><span>01</span>{copy('reveal')}</p>
          <h1><span>{t('titleLine1')}</span><strong>{t('titleLine2')}</strong></h1>
          <p className="reveal-scene-subtitle">{t('subtitle')}</p>
          <Link href="/inventory/aurelia-gt" className="reveal-model-link">
            <span>{copy('featured')}</span><b>AURELIA GT</b><i aria-hidden="true">↗</i>
          </Link>
        </div>

        <div ref={calloutsRef} className="reveal-callouts" aria-label={copy('designDetails')}>
          <svg viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true">
            <path ref={lineOneRef} d="M 780 330 L 905 250 L 1035 250" />
            <path ref={lineTwoRef} d="M 620 442 L 470 520 L 340 520" />
          </svg>
          <div className="reveal-callout reveal-callout-one"><span />{copy('matrixLed')}</div>
          <div className="reveal-callout reveal-callout-two"><span />{copy('sculptedForm')}</div>
        </div>

        <div className="reveal-scene-scroll-cue" aria-hidden="true">
          <span>{locale === 'ar' ? 'مرّر للاستكشاف' : locale === 'fr' ? 'Défiler pour explorer' : 'Scroll to explore'}</span><i />
        </div>
        <div className="reveal-scene-caption" aria-hidden="true">OBSIDIAN / DESIGN STUDY 001</div>
      </div>
    </section>
  );
}
