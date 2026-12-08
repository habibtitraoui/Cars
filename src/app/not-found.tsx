'use client';

import Error from 'next/error';

// Renders when a pathname outside a valid locale is requested
// (e.g. `/unknown.txt`): `[locale]/layout.tsx` receives an invalid
// param and calls notFound(), which bubbles up to this root boundary.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <Error statusCode={404} />
      </body>
    </html>
  );
}
