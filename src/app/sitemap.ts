import type {MetadataRoute} from 'next';
import {routing} from '@/i18n/routing';
import {vehicles} from '@/data/vehicles';

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obsidian-motors.com'
).replace(/\/$/, '');

const STATIC_PATHS = ['', '/inventory', '/about', '/showroom', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const path of STATIC_PATHS) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: path === '' ? 1 : 0.8,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${siteUrl}/${l}${path}`])
          )
        }
      });
    }
  }

  for (const vehicle of vehicles) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${siteUrl}/${locale}/inventory/${vehicle.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [
              l,
              `${siteUrl}/${l}/inventory/${vehicle.slug}`
            ])
          )
        }
      });
    }
  }

  return entries;
}
