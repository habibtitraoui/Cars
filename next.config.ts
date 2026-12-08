import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  allowedDevOrigins: ['*.e2b.app'],
  images: {
    // The committed JPEGs are already web-sized (1408px wide, under 225 KB).
    // Serve them directly so photography never depends on Vercel's Image
    // Optimization quota or runtime optimizer, which can return 402s on Hobby.
    unoptimized: true
  },
  poweredByHeader: false,
  reactStrictMode: true
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
