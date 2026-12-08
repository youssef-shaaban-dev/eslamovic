'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, Globe } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { MEDIA_REGISTRY } from '@/config/media';
import {
  buildWhatsAppUrl,
  NAV_ITEMS,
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

  return (
    <header className="sticky top-0 z-50 border-b border-navy/15 bg-surface-ivory/95 text-navy backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity + Clean ER Monogram Slot */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          onClick={() => setMobileOpen(false)}
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-navy/25 bg-white shadow-xs transition-transform duration-300 group-hover:scale-[1.03]">
            <Image
              src={MEDIA_REGISTRY.brand.logo}
              alt={brandT('logoAlt')}
              fill
              sizes="44px"
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-base font-bold tracking-tight text-navy sm:text-lg">
              {brandT('name')}
            </span>
            <span
              dir="ltr"
              className="hidden text-start text-[11px] font-semibold text-navy/70 sm:block"
            >
              {brandT('phoneDisplay')}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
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
                  isActive
                    ? 'text-navy'
                    : 'text-ink/70 hover:text-navy'
                }`}
              >
                {navT(item.key)}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-navy"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Actions: Language Switcher + WhatsApp CTA */}
        <div className="flex items-center gap-2.5">
          <Link
            href={pathname || '/'}
            locale={targetLocale}
            aria-label={navT('switchLanguageLabel')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-navy/25 bg-white px-3 py-2 text-xs font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
          >
            <Globe className="h-3.5 w-3.5 text-navy" aria-hidden="true" />
            <span>{navT('switchLanguage')}</span>
          </Link>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-navy bg-navy px-4 py-2 text-xs font-bold text-surface-ivory shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
          >
            <WhatsAppIcon className="h-4 w-4 text-gold-light" />
            <span>{navT('bookInspection')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? navT('closeMenu') : navT('openMenu')}
            className="inline-flex items-center justify-center rounded-lg border border-navy/25 bg-white p-2 text-navy transition-colors hover:border-navy lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-navy/15 bg-surface-ivory px-4 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border border-navy/20 bg-white text-navy'
                      : 'text-ink/80 hover:bg-white hover:text-navy'
                  }`}
                >
                  {navT(item.key)}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-navy/10 pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-navy bg-navy px-4 py-2.5 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-light" />
              <span>{navT('bookInspection')}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
