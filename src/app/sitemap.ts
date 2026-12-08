import type { MetadataRoute } from 'next';
import { DEFAULT_LOCALE, LOCALES, ROUTES, SITE_CONFIG } from '@/config/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const routeEntries = Object.values(ROUTES);
  const lastModified = new Date();

  return LOCALES.flatMap((locale) =>
    routeEntries.map((route) => {
      const suffix = route === '/' ? '' : route;
      const url = `${SITE_CONFIG.siteUrl}/${locale}${suffix}`;
      const languages = Object.fromEntries(
        LOCALES.map((loc) => [loc, `${SITE_CONFIG.siteUrl}/${loc}${suffix}`])
      ) as Record<string, string>;
      languages['x-default'] = `${SITE_CONFIG.siteUrl}/${DEFAULT_LOCALE}${suffix}`;

      return {
        url,
        lastModified,
        changeFrequency: route === '/' ? 'weekly' : 'monthly',
        priority: route === '/' ? 1.0 : 0.85,
        alternates: {
          languages,
        },
      };
    })
  );
}
