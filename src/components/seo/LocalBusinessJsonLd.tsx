import { MEDIA_REGISTRY } from '@/config/media';
import { SITE_CONFIG, type AppLocale } from '@/config/site';

interface LocalBusinessJsonLdProps {
  locale: AppLocale;
}

export function LocalBusinessJsonLd({ locale }: LocalBusinessJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE_CONFIG.siteUrl}/#business`,
    name: `${SITE_CONFIG.brandName.en} | ${SITE_CONFIG.brandName.ar}`,
    alternateName:
      locale === 'ar'
        ? SITE_CONFIG.brandName.en
        : SITE_CONFIG.brandName.ar,
    description:
      locale === 'ar'
        ? 'مقاول متخصص في تركيب البورسلين الفاخر والألواح كبيرة المقاس والسيراميك باستخدام ميزان الليزر وأنظمة منع التسنين وشطف ٤٥ درجة وسقية إيبوكسي.'
        : 'Specialized porcelain and ceramic installation contractor executing large-format porcelain slabs, laser-leveled floors, 45-degree mitered edges, and epoxy grouting.',
    url: `${SITE_CONFIG.siteUrl}/${locale}`,
    logo: `${SITE_CONFIG.siteUrl}${MEDIA_REGISTRY.brand.logo}`,
    image: `${SITE_CONFIG.siteUrl}${MEDIA_REGISTRY.home.heroImage}`,
    telephone: SITE_CONFIG.phoneInternational,
    areaServed: [
      {
        '@type': 'Place',
        name: SITE_CONFIG.areaServed.en,
      },
      {
        '@type': 'Place',
        name: SITE_CONFIG.areaServed.ar,
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: SITE_CONFIG.countryCode,
    },
    sameAs: [SITE_CONFIG.facebookUrl],
    knowsLanguage: ['ar', 'en'],
    priceRange: '$$$',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
