import createMiddleware from 'next-intl/middleware';
import {routing} from './i18n/routing';

// Next.js 16 renames middleware.ts → proxy.ts; next-intl's middleware
// plugs straight in and handles locale negotiation + hreflang alternates.
export default createMiddleware(routing);

export const config = {
  // Match every page route, skipping API, Next internals and static files.
  matcher: '/((?!api|trpc|_next|_vercel|_next|.*\\..*).*)'
};
