'use client';

import {motion, useReducedMotion} from 'framer-motion';

/**
 * Periodic champagne glint across a button label — the sweep loop is
 * adapted from Vengeance UI's `animated-button` (mask slit animated via
 * `--mask-x`), with a static render under reduced motion.
 */
export function ButtonShine({children}: {children: React.ReactNode}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <span className="relative z-10 flex items-center justify-center">{children}</span>
    );
  }

  return (
    <motion.span
      className="relative z-10 flex items-center justify-center"
      style={{
        WebkitMaskImage:
          'linear-gradient(-75deg, white calc(var(--mask-x) + 20%), transparent calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))',
        maskImage:
          'linear-gradient(-75deg, white calc(var(--mask-x) + 20%), transparent calc(var(--mask-x) + 30%), white calc(var(--mask-x) + 100%))'
      }}
      initial={{['--mask-x' as string]: '100%'}}
      animate={{['--mask-x' as string]: '-100%'}}
      transition={{
        repeat: Number.POSITIVE_INFINITY,
        duration: 1,
        ease: 'linear',
        repeatDelay: 3.5,
        delay: 0.6
      }}
    >
      {children}
    </motion.span>
  );
}
