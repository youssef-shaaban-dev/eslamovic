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
    <footer className="border-t-2 border-gold/40 bg-navy text-surface-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-2xl border border-gold/35 bg-surface-ivory px-4 py-3 shadow-sm transition-transform duration-200 hover:scale-[1.02]"
            >
              <Image
                src={MEDIA_REGISTRY.brand.logo}
                alt={brandT('logoAlt')}
                width={530}
                height={560}
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-metallic">
              {footerT('description')}
            </p>
            <div className="flex items-center gap-2 text-xs font-medium text-gold-light">
              <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{footerT('areaServed')}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">
              {footerT('quickLinksTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-surface-ivory/85 transition-colors hover:text-gold-light"
                  >
                    <span>{navT(item.key)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Specialties */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">
              {footerT('servicesTitle')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {specialtyKeys.map((idx) => (
                <li key={idx}>
                  <Link
                    href={ROUTES.services}
                    className="text-sm text-surface-ivory/85 transition-colors hover:text-gold-light"
                  >
                    {servicesT(`items.${idx}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-gold-light">
              {footerT('contactTitle')}
            </h3>
            <div className="space-y-2.5">
              <a
                href={telHref}
                className="flex items-center justify-between rounded-lg border border-gold/30 bg-navy-deep px-4 py-2.5 text-sm font-bold text-surface-ivory transition-colors hover:border-gold hover:text-gold-light"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-gold rtl:-scale-x-100" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg bg-gold px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-gold-light"
              >
                <span className="inline-flex items-center gap-2.5">
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{footerT('whatsappCta')}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-surface-ivory transition-colors hover:border-gold/50 hover:text-gold-light"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FacebookIcon className="h-4 w-4 text-gold" />
                  <span>{footerT('facebookCta')}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-metallic rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-metallic sm:flex-row">
          <p>
            © {currentYear} {footerT('rights')}
          </p>
          <p dir="ltr" className="font-mono font-semibold text-gold-light">
            {SITE_CONFIG.phoneInternational}
          </p>
        </div>
      </div>
    </footer>
  );
}
