export const LOCALES = ['ar', 'en'] as const;
export type AppLocale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: AppLocale = 'ar';

export const BRAND_COLORS = {
  navy: '#0D2235',
  navyDeep: '#081726',
  gold: '#C69B63',
  goldLight: '#D8B584',
  slate: '#8E969E',
  surfaceIvory: '#FAF9F6',
  surfaceLight: '#F3F4F6',
  textPrimary: '#14181F',
} as const;

export const SITE_CONFIG = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://eslamovic.com').replace(/\/+$/, ''),
  brandName: {
    ar: 'إسلام لأعمال البورسلين',
    en: 'Eslamóvić — Porcelain Installation',
  },
  shortName: {
    ar: 'إسلام للبورسلين',
    en: 'Eslamóvić',
  },
  phoneInternational: '+201555847990',
  phoneDisplay: '01555847990',
  whatsappNumber: '201555847990',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61560796814831',
  countryCode: 'EG',
  areaServed: {
    ar: 'القاهرة الكبرى، الإسكندرية، والمدن الجديدة',
    en: 'Greater Cairo, Alexandria & New Urban Developments, Egypt',
  },
} as const;

export const ROUTES = {
  home: '/',
  services: '/services',
  projects: '/projects',
  about: '/about',
  contact: '/contact',
} as const;

export type RouteKey = keyof typeof ROUTES;

export const NAV_ITEMS: ReadonlyArray<{ key: RouteKey; href: string }> = [
  { key: 'home', href: ROUTES.home },
  { key: 'about', href: ROUTES.about },
  { key: 'services', href: ROUTES.services },
  { key: 'projects', href: ROUTES.projects },
  { key: 'contact', href: ROUTES.contact },
];

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
}

export function buildTelUrl(): string {
  return `tel:${SITE_CONFIG.phoneInternational}`;
}
