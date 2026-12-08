import type {NextConfig} from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Keep hero/detail imagery sharp on dense displays while staying lean.
    qualities: [75, 85],
    // Source photography maxes out at ~1408px — skip larger renditions
    // that would only upscale (saves bytes on 2x/4k displays).
    deviceSizes: [640, 750, 828, 1080, 1200, 1408, 1920],
    imageSizes: [160, 320, 480, 640]
  },
  poweredByHeader: false,
  reactStrictMode: true
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
