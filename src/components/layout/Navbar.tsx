'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, Globe, ArrowUpRight, Phone } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { MEDIA_REGISTRY } from '@/config/media';
import {
  buildTelUrl,
  buildWhatsAppUrl,
  NAV_ITEMS,
  SITE_CONFIG,
  type AppLocale,
} from '@/config/site';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const navT = useTranslations('nav');
  const brandT = useTranslations('brand');

  const targetLocale: AppLocale = locale === 'ar' ? 'en' : 'ar';
  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));
  const telHref = buildTelUrl();

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-surface-ivory/95 text-navy backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Full Lockup Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src={MEDIA_REGISTRY.brand.logo}
            alt={brandT('logoAlt')}
            width={530}
            height={560}
            priority
            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-14"
          />
        </Link>

        {/* Desktop Navigation (Home -> About -> Services -> Projects -> Contact) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.key}
                href={item.href}
                className={`relative rounded-md px-3.5 py-2 text-sm font-semibold transition-colors duration-200 ${
                  isActive ? 'text-navy' : 'text-ink/70 hover:text-navy'
                }`}
              >
                {navT(item.key)}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Language Switcher + WhatsApp CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href={pathname || '/'}
            locale={targetLocale}
            aria-label={navT('switchLanguageLabel')}
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 rounded-full border border-navy/25 bg-white px-3.5 py-2 text-xs font-bold text-navy transition-colors hover:border-gold hover:bg-gold/10"
          >
            <Globe className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{navT('switchLanguage')}</span>
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-navy bg-navy px-4 py-2 text-xs font-bold text-surface-ivory shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-light" />
            <span>{navT('bookInspection')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? navT('closeMenu') : navT('openMenu')}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 lg:hidden ${
              mobileOpen
                ? 'border-gold bg-gold/15 text-navy rotate-90'
                : 'border-navy/25 bg-white text-navy hover:border-gold'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth Animated Editorial Mobile Drawer */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-gold/25 bg-surface-ivory/98 px-5 pb-6 pt-3 shadow-xl backdrop-blur-xl">
            <nav aria-label="Mobile" className="divide-y divide-navy/10">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.href);
                const indexLabel = `0${idx + 1}`;

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`group flex items-center justify-between py-4 transition-all duration-200 ${
                      isActive
                        ? 'text-navy'
                        : 'text-navy/85 hover:text-navy'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-gold">
                        {indexLabel}
                      </span>
                      <span
                        className={`font-display text-lg font-bold transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                          isActive ? 'text-navy' : ''
                        }`}
                      >
                        {navT(item.key)}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-200 rtl:-scale-x-100 ${
                        isActive
                          ? 'text-gold'
                          : 'text-navy/45 group-hover:text-gold'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Concierge / Direct Contact Strip */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-gold/35 bg-white px-4 py-3.5 shadow-2xs">
              <a
                href={telHref}
                dir="ltr"
                className="inline-flex items-center gap-2 font-mono text-xs font-bold text-navy hover:text-gold"
              >
                <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-navy"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>{navT('bookInspection')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
