import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ChevronRight, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { ROUTES } from '@/config/site';
import { HeroReveal } from '@/components/motion/GsapMotion';

interface PageHeroProps {
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
}

export async function PageHero({
  breadcrumbLabel,
  eyebrow,
  title,
  subtitle,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  const navT = await getTranslations('nav');

  return (
    <section className="relative overflow-hidden border-b border-gold/25 bg-navy text-white">
      {/* Background Architectural Image */}
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Atmospheric Editorial Scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-ink/75 to-ink/55 rtl:bg-gradient-to-l" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <HeroReveal className="max-w-3xl">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            data-hero-animate
            className="flex items-center gap-2 text-xs font-semibold sm:text-sm"
          >
            <Link
              href={ROUTES.home}
              className="text-surface-ivory/80 transition-colors hover:text-gold-light"
            >
              {navT('home')}
            </Link>
            <ChevronRight
              className="h-3.5 w-3.5 text-slate-metallic rtl:rotate-180"
              aria-hidden="true"
            />
            <span className="text-gold-light">{breadcrumbLabel}</span>
          </nav>

          {/* Eyebrow Pill */}
          <div
            data-hero-animate
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/45 bg-ink/50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-light backdrop-blur-md"
          >
            <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>

          {/* Page H1 */}
          <h1
            data-hero-animate
            className="mt-4 font-display text-3xl font-extrabold leading-tight text-white drop-shadow-sm sm:text-5xl"
          >
            {title}
          </h1>

          {/* Subtitle */}
          <p
            data-hero-animate
            className="mt-4 max-w-2xl text-sm leading-relaxed text-surface-ivory/90 sm:text-lg"
          >
            {subtitle}
          </p>
        </HeroReveal>
      </div>
    </section>
  );
}
