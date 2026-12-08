'use client';

import * as React from 'react';

/**
 * Local replacements for the three Animate UI utilities that the vendored
 * `stars-background` / `topography-background` components imported from
 * `@animate-ui/react`. That package pins `motion@^14` as a peer dependency,
 * which conflicts with the `motion@15` this project runs (and broke Vercel's
 * strict `npm install`), so the utilities live here instead — semantics are
 * identical to Animate UI's implementations.
 */

/** `true` while the tab is visible (`true` during SSR — matches Animate UI). */
export function usePageVisible(): boolean {
  return React.useSyncExternalStore(
    (onChange) => {
      document.addEventListener('visibilitychange', onChange);
      return () => document.removeEventListener('visibilitychange', onChange);
    },
    () => document.visibilityState === 'visible',
    () => true
  );
}
