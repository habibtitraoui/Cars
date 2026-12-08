import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Keep hero/detail imagery sharp on dense displays while staying lean.
    qualities: [75, 85]
  },
  poweredByHeader: false,
  reactStrictMode: true
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
