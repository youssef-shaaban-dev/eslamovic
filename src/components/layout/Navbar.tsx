'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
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

gsap.registerPlugin(useGSAP);

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [shouldRenderDrawer, setShouldRenderDrawer] = useState(false);
  const drawerWrapRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const navT = useTranslations('nav');
  const brandT = useTranslations('brand');

  const targetLocale: AppLocale = locale === 'ar' ? 'en' : 'ar';
  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));
  const telHref = buildTelUrl();

  const openMenu = () => {
    setShouldRenderDrawer(true);
    setMobileOpen(true);
  };

  const closeMenu = () => {
    setMobileOpen(false);
  };

  const toggleMenu = () => {
    if (mobileOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  };

  // Close on Escape and lock background scroll while open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  // Luxury unhurried GSAP open/close + staggered link reveal
  useGSAP(
    () => {
      if (!shouldRenderDrawer) return;
      const backdrop = backdropRef.current;
      const panel = panelRef.current;
      if (!backdrop || !panel) return;

      const items = panel.querySelectorAll('[data-mobile-nav-item]');
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      const ctx = gsap.context(() => {
        if (mobileOpen) {
          if (reducedMotion) {
            gsap.set([backdrop, panel, items], { clearProps: 'all' });
            return;
          }

          gsap.fromTo(
            backdrop,
            { opacity: 0 },
            { opacity: 1, duration: 0.45, ease: 'power2.out' }
          );

          gsap.fromTo(
            panel,
            { opacity: 0, y: -18 },
            { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out' }
          );

          gsap.fromTo(
            items,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.52,
              stagger: 0.085,
              delay: 0.12,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        } else {
          if (reducedMotion) {
            setShouldRenderDrawer(false);
            return;
          }

          const tl = gsap.timeline({
            onComplete: () => setShouldRenderDrawer(false),
          });

          tl.to(items, {
            opacity: 0,
            y: -10,
            duration: 0.28,
            stagger: { each: 0.04, from: 'end' },
            ease: 'power2.in',
          })
            .to(
              panel,
              { opacity: 0, y: -14, duration: 0.38, ease: 'power3.inOut' },
              '-=0.14'
            )
            .to(
              backdrop,
              { opacity: 0, duration: 0.35, ease: 'power2.inOut' },
              '<'
            );
        }
      }, drawerWrapRef);

      return () => ctx.revert();
    },
    { dependencies: [mobileOpen, shouldRenderDrawer], scope: drawerWrapRef }
  );

  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-surface-ivory/95 text-navy backdrop-blur-md">
      <div className="relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Full Lockup Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          onClick={closeMenu}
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
            onClick={closeMenu}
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
            onClick={toggleMenu}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? navT('closeMenu') : navT('openMenu')}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-500 lg:hidden ${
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

      {/* Overlay Mobile Drawer (Covers Hero without pushing layout down) */}
      {shouldRenderDrawer && (
        <div ref={drawerWrapRef} className="lg:hidden">
          {/* Soft Blurred Backdrop */}
          <div
            ref={backdropRef}
            onClick={closeMenu}
            aria-hidden="true"
            className="fixed inset-x-0 top-full bottom-0 z-40 h-screen bg-ink/35 backdrop-blur-xs"
          />

          {/* Floating Editorial Menu Panel */}
          <div
            ref={panelRef}
            className="absolute inset-x-0 top-full z-50 border-t border-gold/25 bg-surface-ivory/98 px-5 pb-7 pt-3 shadow-2xl backdrop-blur-xl"
          >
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
                    data-mobile-nav-item
                    onClick={closeMenu}
                    className={`group flex items-center justify-between py-4 transition-colors duration-200 ${
                      isActive
                        ? 'text-navy'
                        : 'text-navy/85 hover:text-navy'
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-gold">
                        {indexLabel}
                      </span>
                      <span className="font-display text-lg font-bold transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                        {navT(item.key)}
                      </span>
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 rtl:-scale-x-100 ${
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
            <div
              data-mobile-nav-item
              className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-gold/35 bg-white px-4 py-3.5 shadow-2xs"
            >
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
                onClick={closeMenu}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-navy"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                <span>{navT('bookInspection')}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
