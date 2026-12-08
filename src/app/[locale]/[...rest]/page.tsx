import {notFound} from 'next/navigation';

/**
 * Catch-all for any path that does not match a real route under a valid
 * locale — bubbles into `[locale]/not-found.tsx`.
 */
export default function CatchAllPage() {
  notFound();
}
