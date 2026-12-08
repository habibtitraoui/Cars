'use client';

import Image from 'next/image';
import {useLocale, useTranslations} from 'next-intl';
import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {Link} from '@/i18n/navigation';
import {getVehicle} from '@/data/vehicles';
import type {Locale} from '@/i18n/routing';
import {Hero} from '@/components/home/Hero';
import {gsap, prefersReducedMotion} from '@/lib/animation/gsap';

const aurelia = getVehicle('aurelia-gt')!;
const zephyr = getVehicle('zephyr-r')!;
const solaris = getVehicle('solaris-one')!;
const sovereign = getVehicle('sovereign-s')!;
const numberFormat = (locale: string) => new Intl.NumberFormat(locale);

/** The scroll story follows the opening reveal, then hands off to the existing homepage content. */
export function CinematicJourney() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(1);
  const [progressVisible, setProgressVisible] = useState(true);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stages = Array.from(root.querySelectorAll<HTMLElement>('[data-cinematic-stage]'));
    let frame = 0;
    const update = () => {
      frame = 0;
      const center = window.innerHeight * 0.5;
      const current = stages.find((stage) => {
        const bounds = stage.getBoundingClientRect();
        return bounds.top <= center && bounds.bottom >= center;
      });
      setProgressVisible(Boolean(current));
      if (current) setActiveStage(Number(current.dataset.cinematicStage));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={rootRef} className="cinematic-journey">
      <Hero />
      <JourneyScenes />
      <JourneyProgress activeStage={activeStage} visible={progressVisible} />
    </div>
  );
}

function JourneyProgress({activeStage, visible}: {activeStage: number; visible: boolean}) {
  const t = useTranslations('Showcase');
  const current = Math.min(activeStage, 5);
  return (
    <div className={`journey-progress${visible ? ' is-visible' : ''}`} aria-label={t('sceneProgress')}>
      <div className="journey-progress-rail" aria-hidden="true">
        <span className="journey-current">{activeStage === 6 ? 'FIN' : `0${current}`}</span>
        <div className="journey-steps">
          {[1, 2, 3, 4, 5].map((step) => (
            <span key={step} className={step <= current ? 'is-complete' : ''} />
          ))}
        </div>
        <span>05</span>
      </div>
      <div className="journey-progress-segments" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((step) => (
          <span key={step} className={step <= activeStage ? 'is-complete' : ''} />
        ))}
      </div>
    </div>
  );
}

function JourneyScenes() {
  const locale = useLocale();
  const t = useTranslations('Showcase');
  const vehicleT = useTranslations('Vehicle');
  const navT = useTranslations('Nav');
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>('[data-cinematic-stage]', root);
      scenes.forEach((scene) => {
        const image = scene.querySelector<HTMLElement>('[data-stage-image]');
        const copy = scene.querySelector<HTMLElement>('[data-stage-copy]');
        if (image) {
          gsap.fromTo(image, {scale: 1.1, opacity: 0.55}, {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {trigger: scene, start: 'top bottom', end: 'top top', scrub: 0.65}
          });
          gsap.fromTo(image, {opacity: 1}, {
            opacity: 0.38,
            ease: 'none',
            scrollTrigger: {trigger: scene, start: 'bottom bottom', end: 'bottom top', scrub: 0.65}
          });
        }
        if (copy) {
          gsap.fromTo(copy, {y: 34, opacity: 0}, {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {trigger: scene, start: 'top 78%', end: 'top 35%', scrub: 0.55}
          });
        }
        scene.querySelectorAll<SVGPathElement>('[data-draw-path]').forEach((path) => {
          const length = path.getTotalLength();
          gsap.fromTo(path, {strokeDasharray: length, strokeDashoffset: length}, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {trigger: scene, start: 'top 72%', end: 'top 28%', scrub: 0.7}
          });
        });
        const curve = scene.querySelector<SVGPathElement>('[data-power-curve]');
        if (curve) {
          const length = curve.getTotalLength();
          gsap.fromTo(curve, {strokeDasharray: length, strokeDashoffset: length}, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {trigger: scene, start: 'top 75%', end: 'top 22%', scrub: 0.65}
          });
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const format = numberFormat(locale);
  const powerText = `${format.format(solaris.specs.power)} hp`;
  const accelerateText = `${format.format(solaris.specs.acceleration)} s`;
  const speedText = `${format.format(solaris.specs.topSpeed)} km/h`;

  return (
    <section ref={rootRef} className="journey-scenes" aria-label={t('sceneProgress')}>
      {/* 02 — LIGHTING */}
      <article className="journey-stage lighting-stage" data-cinematic-stage="2" aria-labelledby="lighting-title">
        <div className="journey-stage-frame" style={{position: 'sticky', top: 0, width: '100%', height: '100svh'}}>
          <div className="journey-stage-image" data-stage-image aria-hidden="true" style={{position: 'absolute', inset: 0}}>
            <Image src={zephyr.image} alt="" fill sizes="100vw" quality={75} className="object-cover object-center" />
          </div>
          <div className="journey-stage-shade lighting-shade" />
          <div className="lighting-beam" aria-hidden="true" />
          <div className="journey-stage-copy lighting-copy" data-stage-copy>
            <p className="showcase-kicker"><span>02</span>{t('lighting')}</p>
            <h2 id="lighting-title">{t('lightingTitle')}</h2>
            <p>{t('lightingDescription')}</p>
            <div className="scene-feature-chip"><i />{vehicleT('features.matrixLed')}<span>·</span>ZEPHYR R</div>
          </div>
          <div className="lighting-roadline" aria-hidden="true"><i /><i /><i /></div>
          <p className="journey-image-caption">ZEPHYR R <span>·</span> {zephyr.exteriorColor[locale as Locale]}</p>
        </div>
      </article>

      {/* 03 — CONTROL */}
      <article className="journey-stage control-stage" data-cinematic-stage="3" aria-labelledby="control-title">
        <div className="journey-stage-frame" style={{position: 'sticky', top: 0, width: '100%', height: '100svh'}}>
          <div className="journey-stage-image control-image" data-stage-image aria-hidden="true" style={{position: 'absolute', inset: 0}}>
            <Image src={aurelia.image} alt="" fill sizes="100vw" quality={75} className="object-cover object-center" />
          </div>
          <div className="journey-stage-shade control-shade" />
          <div className="journey-stage-copy control-copy" data-stage-copy>
            <p className="showcase-kicker"><span>03</span>{t('control')}</p>
            <h2 id="control-title">{t('controlTitle')}</h2>
            <p>{t('controlDescription')}</p>
            <Link href="/inventory/aurelia-gt" className="scene-text-link">AURELIA GT <span aria-hidden="true">↗</span></Link>
          </div>
          <svg className="powertrain-overlay" viewBox="0 0 1200 700" preserveAspectRatio="none" role="img" aria-label={`${vehicleT('specs.engine')}: ${vehicleT(`engine.${aurelia.specs.engine}`)}; ${vehicleT('specs.drivetrain')}: ${vehicleT(`drivetrain.${aurelia.specs.drivetrain}`)}`}>
            <defs><filter id="powertrain-glow"><feGaussianBlur stdDeviation="6" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <path d="M375 410 C460 380 540 372 635 387 S795 410 875 390" className="drive-shaft" data-draw-path />
            <path d="M405 395 C420 354 468 348 495 378 L485 417 L420 425Z" className="engine-form" data-draw-path />
            <path d="M640 383 C669 365 719 368 737 391 L728 420 L646 419Z" className="gear-form" data-draw-path />
            <circle cx="420" cy="450" r="70" className="wheel-ring" />
            <circle cx="420" cy="450" r="48" className="wheel-core" />
            <circle cx="800" cy="450" r="70" className="wheel-ring" />
            <circle cx="800" cy="450" r="48" className="wheel-core" />
            <path d="M447 355 L400 284 L320 284" className="callout-line" data-draw-path />
            <path d="M696 366 L760 286 L850 286" className="callout-line" data-draw-path />
            <path d="M762 421 L865 500 L950 500" className="callout-line" data-draw-path />
          </svg>
          <div className="powertrain-label label-engine"><span>{t('engine')}</span><b>{vehicleT(`engine.${aurelia.specs.engine}`)}</b></div>
          <div className="powertrain-label label-transmission"><span>{t('transmission')}</span><b>{vehicleT(`transmission.${aurelia.specs.transmission}`)}</b></div>
          <div className="powertrain-label label-drive"><span>{t('drivetrain')}</span><b>{vehicleT(`drivetrain.${aurelia.specs.drivetrain}`)}</b></div>
          <p className="journey-image-caption">{format.format(aurelia.specs.power)} hp <span>·</span> {vehicleT('specs.power')}</p>
        </div>
      </article>

      {/* 04 — PERFORMANCE */}
      <article className="journey-stage performance-stage" data-cinematic-stage="4" aria-labelledby="performance-title">
        <div className="journey-stage-frame" style={{position: 'sticky', top: 0, width: '100%', height: '100svh'}}>
          <div className="journey-stage-image performance-image" data-stage-image aria-hidden="true" style={{position: 'absolute', inset: 0}}>
            <Image src="/images/about-hero.jpg" alt="" fill sizes="100vw" quality={75} className="object-cover object-center" />
          </div>
          <div className="journey-stage-shade performance-shade" />
          <div className="performance-light-wash" aria-hidden="true" />
          <div className="journey-stage-copy performance-copy" data-stage-copy>
            <p className="showcase-kicker"><span>04</span>{t('performance')}</p>
            <h2 id="performance-title">{t('performanceTitle')}</h2>
            <p>{t('performanceDescription')}</p>
            <Link href="/inventory/solaris-one" className="scene-text-link">SOLARIS ONE <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="performance-data-panel">
            <div className="performance-data-header"><span>{t('powerCurve')}</span><b>{t('peakPower')}</b></div>
            <svg viewBox="0 0 520 190" role="img" aria-label={`${t('powerCurve')}: ${powerText}`}>
              <path d="M0 28H520M0 82H520M0 136H520M0 188H520" className="graph-grid" />
              <path d="M20 172 C72 167 94 153 130 151 S190 144 218 123 S268 101 304 89 S355 60 383 54 S440 23 500 14" className="power-curve" data-power-curve />
              <circle cx="500" cy="14" r="4" className="power-dot" />
            </svg>
            <div className="performance-stats">
              <div><strong>{powerText}</strong><span>{vehicleT('specs.power')}</span></div>
              <div><strong>{accelerateText}</strong><span>{vehicleT('specs.acceleration')}</span></div>
              <div><strong>{speedText}</strong><span>{vehicleT('specs.topSpeed')}</span></div>
            </div>
          </div>
          <p className="journey-image-caption">SOLARIS ONE <span>·</span> {solaris.specs.year}</p>
        </div>
      </article>

      {/* 05 — NIGHT VISION */}
      <article className="journey-stage vision-stage" data-cinematic-stage="5" aria-labelledby="nightvision-title">
        <div className="journey-stage-frame" style={{position: 'sticky', top: 0, width: '100%', height: '100svh'}}>
          <div className="journey-stage-image vision-image" data-stage-image aria-hidden="true" style={{position: 'absolute', inset: 0}}>
            <Image src={sovereign.image} alt="" fill sizes="100vw" quality={75} className="object-cover object-center" />
          </div>
          <div className="vision-tunnel" aria-hidden="true"><i /><i /><i /><i /></div>
          <div className="vision-scan" aria-hidden="true" />
          <div className="vision-reticle vision-car" aria-hidden="true"><span>01</span></div>
          <div className="vision-reticle vision-person" aria-hidden="true"><span>02</span></div>
          <div className="vision-person-shape" aria-hidden="true"><i /><b /></div>
          <div className="vision-readout"><span className="vision-live-dot" />{t('nightVision')}<b>{t('visionActive')}</b></div>
          <div className="journey-stage-copy vision-copy" data-stage-copy>
            <p className="showcase-kicker"><span>05</span>{t('nightVision')}</p>
            <h2 id="nightvision-title">{t('nightVisionTitle')}</h2>
            <p>{t('nightVisionDescription')}</p>
            <div className="scene-feature-chip"><i />{vehicleT('features.nightVision')}<span>·</span>SOVEREIGN S</div>
          </div>
          <div className="vision-detection detection-car"><span>01</span>{t('targetVehicle')}</div>
          <div className="vision-detection detection-person"><span>02</span>{t('pedestrian')}</div>
          <p className="journey-image-caption">SOVEREIGN S <span>·</span> {t('visionStudy')}</p>
        </div>
      </article>

      {/* 06 — FINALE */}
      <article className="journey-stage finale-stage" data-cinematic-stage="6" aria-labelledby="finale-title">
        <div className="journey-stage-frame" style={{position: 'sticky', top: 0, width: '100%', height: '100svh'}}>
          <div className="journey-stage-image finale-image" data-stage-image aria-hidden="true" style={{position: 'absolute', inset: 0}}>
            <Image src="/images/showroom-exterior.jpg" alt="" fill sizes="100vw" quality={75} className="object-cover object-center" />
          </div>
          <div className="journey-stage-shade finale-shade" />
          <div className="finale-content" data-stage-copy>
            <p className="showcase-kicker"><span>END</span>{t('finale')}</p>
            <h2 id="finale-title">{t('finaleTitle')}</h2>
            <p>{t('finaleDescription')}</p>
            <div className="finale-actions">
              <Link href="/inventory/aurelia-gt" className="finale-button finale-button-gold">{navT('configure')}<span aria-hidden="true">↗</span></Link>
              <Link href="/about" className="finale-button finale-button-outline">{t('exploreTechnology')}<span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <p className="journey-image-caption">OBSIDIAN <span>·</span> ALGIERS</p>
        </div>
      </article>
    </section>
  );
}
