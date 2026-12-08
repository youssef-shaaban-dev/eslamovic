'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { MEDIA_REGISTRY } from '@/config/media';
import { buildWhatsAppUrl, ROUTES } from '@/config/site';
import { HeroReveal } from '@/components/motion/GsapMotion';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

interface ThumbItem {
  key: 'slabs' | 'bathrooms' | 'kitchens' | 'stairs' | 'commercial' | 'laser';
  src: string;
}

const HERO_THUMBS: ReadonlyArray<ThumbItem> = [
  { key: 'slabs', src: MEDIA_REGISTRY.home.heroImage },
  { key: 'bathrooms', src: MEDIA_REGISTRY.projects.bathroomSlate },
  { key: 'kitchens', src: MEDIA_REGISTRY.projects.kitchenWaterfall },
  { key: 'stairs', src: MEDIA_REGISTRY.projects.stairsTravertine },
  { key: 'commercial', src: MEDIA_REGISTRY.projects.commercialLobby },
  { key: 'laser', src: MEDIA_REGISTRY.home.craftsmanshipImage },
];

export function HeroShowcase() {
  const brandT = useTranslations('brand');
  const homeT = useTranslations('home');
  const [activeIndex, setActiveIndex] = useState(0);

  const activeThumb = HERO_THUMBS[activeIndex] ?? HERO_THUMBS[0];
  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));

  return (
    <section className="bg-surface-ivory pb-10 pt-3 sm:pb-14 sm:pt-5">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Full-Bleed Architectural Hero Frame */}
        <div className="relative min-h-[460px] overflow-hidden rounded-3xl border border-navy/20 bg-navy shadow-2xl sm:min-h-[540px] lg:min-h-[600px]">
          <Image
            key={activeThumb.src}
            src={activeThumb.src}
            alt={homeT('hero.heroImageAlt')}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover transition-opacity duration-500"
          />
          {/* Rich editorial readability scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/45 to-ink/75" />

          <div className="relative z-10 flex min-h-[460px] flex-col items-center justify-center px-5 pb-20 pt-12 text-center sm:min-h-[540px] sm:px-10 sm:pb-24 lg:min-h-[600px]">
            <HeroReveal className="mx-auto max-w-3xl space-y-6">
              <div
                data-hero-animate
                className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-ink/45 px-4 py-1.5 text-xs font-bold tracking-wider text-gold-light backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                <span>{homeT('hero.eyebrow')}</span>
              </div>

              <h1
                data-hero-animate
                className="font-display text-3xl font-extrabold leading-[1.18] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.5rem]"
              >
                {homeT('hero.title')}
              </h1>

              <p
                data-hero-animate
                className="mx-auto max-w-2xl text-sm leading-relaxed text-surface-ivory/90 sm:text-lg"
              >
                {homeT('hero.subtitle')}
              </p>

              {/* Responsive Dual-Action CTA (Stacked sleek pills on mobile, unified capsule on sm+) */}
              <div
                data-hero-animate
                className="mx-auto flex w-full max-w-xs flex-col items-stretch justify-center gap-2.5 sm:inline-flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-white/25 sm:bg-ink/55 sm:p-1.5 sm:shadow-xl sm:backdrop-blur-md"
              >
                <Link
                  href={ROUTES.projects}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-navy shadow-md transition-colors hover:bg-surface-ivory sm:w-auto sm:px-6 sm:shadow-none sm:text-sm"
                >
                  <span>{homeT('hero.secondaryCta')}</span>
                  <ArrowRight className="h-4 w-4 text-gold rtl:rotate-180" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-ink/60 px-5 py-3 text-xs font-bold text-white backdrop-blur-md transition-colors hover:bg-ink/75 sm:w-auto sm:border-transparent sm:bg-transparent sm:px-6 sm:backdrop-blur-none sm:hover:bg-white/10 sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                  <span>{homeT('hero.primaryCta')}</span>
                </a>
              </div>
            </HeroReveal>
          </div>
        </div>

        {/* Floating Architectural Thumbnail Strip */}
        <div className="relative z-20 mx-auto -mt-12 max-w-6xl px-2 sm:-mt-16 sm:px-6">
          <div className="rounded-2xl border border-gold/30 bg-white p-2.5 shadow-2xl sm:p-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-6">
              {HERO_THUMBS.map((thumb, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={thumb.key}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={`group relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      isActive
                        ? 'border-gold shadow-md scale-[1.02]'
                        : 'border-transparent opacity-85 hover:opacity-100 hover:border-navy/30'
                    }`}
                  >
                    <Image
                      src={thumb.src}
                      alt={homeT(`hero.thumbs.${thumb.key}`)}
                      fill
                      sizes="(max-width: 640px) 33vw, 180px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                    <span className="absolute inset-x-2 bottom-1.5 text-start font-display text-[11px] font-bold leading-tight text-white drop-shadow-xs sm:text-xs">
                      {homeT(`hero.thumbs.${thumb.key}`)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4 Precision Trust Checkmarks */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs font-semibold text-navy/85 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              {homeT('hero.badgePrecision')}
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              {homeT('hero.badgeFormat')}
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              {homeT('hero.badgeEpoxy')}
            </span>
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              {homeT('hero.badgeLaser')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
