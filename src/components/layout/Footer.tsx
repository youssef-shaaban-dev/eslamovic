import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Phone, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { MEDIA_REGISTRY } from '@/config/media';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  NAV_ITEMS,
  ROUTES,
  SITE_CONFIG,
} from '@/config/site';
import { FacebookIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

export async function Footer() {
  const brandT = await getTranslations('brand');
  const navT = await getTranslations('nav');
  const footerT = await getTranslations('footer');
  const servicesT = await getTranslations('services');

  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));
  const telHref = buildTelUrl();
  const currentYear = new Date().getFullYear();

  const specialtyKeys = [0, 1, 2, 3, 4] as const;

  return (
    <footer className="border-t-2 border-navy/20 bg-surface-light text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-navy/25 bg-white shadow-xs">
                <Image
                  src={MEDIA_REGISTRY.brand.logo}
                  alt={brandT('logoAlt')}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold text-navy">
                  {brandT('name')}
                </p>
                <p className="text-xs font-semibold text-gold">
                  {brandT('shortName')}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ink/75">
              {footerT('description')}
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-navy">
              <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{footerT('areaServed')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy">
              {footerT('quickLinksTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-ink/75 transition-colors hover:text-navy"
                  >
                    <span>{navT(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Specialties */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy">
              {footerT('servicesTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {specialtyKeys.map((idx) => (
                <li key={idx}>
                  <Link
                    href={ROUTES.services}
                    className="text-sm font-medium text-ink/75 transition-colors hover:text-navy"
                  >
                    {servicesT(`items.${idx}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-navy">
              {footerT('contactTitle')}
            </h3>
            <div className="space-y-2.5">
              <a
                href={telHref}
                className="flex items-center justify-between rounded-lg border border-navy/25 bg-white px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-navy" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-gold rtl:-scale-x-100" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-navy bg-navy px-4 py-2.5 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                  <span>{footerT('whatsappCta')}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-gold-light rtl:-scale-x-100" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-navy/20 bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FacebookIcon className="h-4 w-4 text-navy" />
                  <span>{footerT('facebookCta')}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-navy/60 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy/15 pt-6 text-xs text-ink/70 sm:flex-row">
          <p>
            © {currentYear} {footerT('rights')}
          </p>
          <p dir="ltr" className="font-mono font-semibold text-navy">
            {SITE_CONFIG.phoneInternational}
          </p>
        </div>
      </div>
    </footer>
  );
}
