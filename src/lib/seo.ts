import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MEDIA_REGISTRY } from '@/config/media';
import {
  DEFAULT_LOCALE,
  LOCALES,
  SITE_CONFIG,
  type AppLocale,
  type RouteKey,
} from '@/config/site';

interface BuildPageMetadataOptions {
  locale: AppLocale;
  pageKey: RouteKey;
  /** Route path relative to locale root, e.g. '' or '/services' */
  pathname?: string;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '';
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export async function buildPageMetadata({
  locale,
  pageKey,
  pathname = '',
}: BuildPageMetadataOptions): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: 'seo' });
  const brandT = await getTranslations({ locale, namespace: 'brand' });

  const suffix = normalizePath(pathname);
  const canonicalUrl = `${SITE_CONFIG.siteUrl}/${locale}${suffix}`;

  const languages = Object.fromEntries(
    LOCALES.map((loc) => [loc, `${SITE_CONFIG.siteUrl}/${loc}${suffix}`])
  ) as Record<string, string>;
  languages['x-default'] = `${SITE_CONFIG.siteUrl}/${DEFAULT_LOCALE}${suffix}`;

  const title = t(`${pageKey}.title`);
  const description = t(`${pageKey}.description`);
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${MEDIA_REGISTRY.home.heroImage}`;

  return {
    metadataBase: new URL(SITE_CONFIG.siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: brandT('name'),
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_EG'],
      type: 'website',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
