import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { MEDIA_REGISTRY } from '@/config/media';
import { buildTelUrl, buildWhatsAppUrl, ROUTES, SITE_CONFIG } from '@/config/site';
import { FEATURED_PROJECTS } from '@/features/projects/data/projects';
import { HeroReveal, ScrollReveal } from '@/components/motion/GsapMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { ReelShowcase } from './ReelShowcase';

export async function HomePageContent() {
  const brandT = await getTranslations('brand');
  const homeT = await getTranslations('home');
  const projectsT = await getTranslations('projects');

  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));
  const telHref = buildTelUrl();

  const stats = [0, 1, 2, 3].map((idx) => ({
    value: homeT(`valueProp.stats.${idx}.value`),
    label: homeT(`valueProp.stats.${idx}.label`),
  }));

  const standards = [
    {
      icon: Ruler,
      code: homeT('standards.items.0.code'),
      title: homeT('standards.items.0.title'),
      description: homeT('standards.items.0.description'),
    },
    {
      icon: Layers,
      code: homeT('standards.items.1.code'),
      title: homeT('standards.items.1.title'),
      description: homeT('standards.items.1.description'),
    },
    {
      icon: Sparkles,
      code: homeT('standards.items.2.code'),
      title: homeT('standards.items.2.title'),
      description: homeT('standards.items.2.description'),
    },
    {
      icon: ShieldCheck,
      code: homeT('standards.items.3.code'),
      title: homeT('standards.items.3.title'),
      description: homeT('standards.items.3.description'),
    },
  ];

  const reelClips = [0, 1].map((idx) => ({
    id: homeT(`reel.clips.${idx}.id`),
    title: homeT(`reel.clips.${idx}.title`),
    caption: homeT(`reel.clips.${idx}.caption`),
  }));

  return (
    <>
      {/* 1. LUXURY ARCHITECTURAL HERO (LIGHT SURFACE + NAVY CONTENT & BORDERS) */}
      <section className="relative overflow-hidden border-b border-navy/15 bg-surface-ivory text-ink">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute -top-24 start-1/4 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-24">
          <HeroReveal className="space-y-6 lg:col-span-6">
            <div
              data-hero-animate
              className="inline-flex items-center gap-3 rounded-full border border-navy/25 bg-white px-4 py-1.5 text-xs font-bold tracking-wider text-navy shadow-2xs"
            >
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
              <span>{homeT('hero.eyebrow')}</span>
            </div>

            <h1
              data-hero-animate
              className="font-display text-3xl font-extrabold leading-[1.2] tracking-tight text-navy sm:text-5xl lg:text-[3.25rem]"
            >
              {homeT('hero.title')}
            </h1>

            <p
              data-hero-animate
              className="max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg"
            >
              {homeT('hero.subtitle')}
            </p>

            {/* Quick WhatsApp & Projects CTAs */}
            <div
              data-hero-animate
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-navy bg-navy px-6 py-3.5 text-sm font-bold text-surface-ivory shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-deep"
              >
                <WhatsAppIcon className="h-5 w-5 text-gold-light" />
                <span>{homeT('hero.primaryCta')}</span>
              </a>

              <Link
                href={ROUTES.projects}
                className="inline-flex items-center gap-2 rounded-xl border border-navy/30 bg-white px-6 py-3.5 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span>{homeT('hero.secondaryCta')}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>

            {/* Precision Badges */}
            <div
              data-hero-animate
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-navy/15 pt-6 text-xs font-semibold text-navy sm:text-sm"
            >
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
            </div>
          </HeroReveal>

          {/* Hero Visual Frame */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-navy/25 bg-surface-light shadow-xl">
              <Image
                src={MEDIA_REGISTRY.home.heroImage}
                alt={homeT('hero.heroImageAlt')}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Floating Navy-Bordered Light Accent Card */}
            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-navy/25 bg-white/95 px-5 py-3.5 shadow-lg backdrop-blur-md sm:absolute sm:-bottom-5 sm:start-6 sm:end-6 sm:mt-0">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-gold">
                  {brandT('shortName')}
                </p>
                <p className="font-display text-sm font-bold text-navy">
                  {brandT('tagline')}
                </p>
              </div>
              <a
                href={telHref}
                dir="ltr"
                className="shrink-0 rounded-lg border border-navy/30 bg-surface-ivory px-3.5 py-1.5 font-mono text-xs font-bold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-surface-ivory"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUE PROPOSITION & METRICS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow={homeT('valueProp.eyebrow')}
                title={homeT('valueProp.title')}
                subtitle={homeT('valueProp.description')}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-navy/20 bg-surface-ivory p-6 transition-colors hover:border-navy"
                >
                  <p
                    dir="ltr"
                    className="font-display text-2xl font-extrabold text-navy sm:text-3xl"
                  >
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-ink/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. PRECISION CRAFTSMANSHIP STANDARDS */}
      <section className="border-y border-navy/15 bg-surface-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow={homeT('standards.eyebrow')}
              title={homeT('standards.title')}
              subtitle={homeT('standards.subtitle')}
            />
          </ScrollReveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch">
            <ScrollReveal
              staggerSelector="[data-standard-card]"
              className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
            >
              {standards.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.code}
                    data-standard-card
                    className="flex flex-col justify-between rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-navy"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-sm font-bold text-gold">
                          {item.code}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink/75">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </ScrollReveal>

            <ScrollReveal className="lg:col-span-5">
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border-2 border-navy/25 bg-white shadow-md">
                <Image
                  src={MEDIA_REGISTRY.home.craftsmanshipImage}
                  alt={homeT('standards.imageAlt')}
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 4. FEATURED PORCELAIN PROJECTS GRID */}
      <section className="bg-surface-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow={homeT('featured.eyebrow')}
              title={homeT('featured.title')}
              subtitle={homeT('featured.subtitle')}
            />
            <Link
              href={ROUTES.projects}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-navy/30 bg-white px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy hover:text-surface-ivory"
            >
              <span>{homeT('featured.viewAll')}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <ScrollReveal
            staggerSelector="[data-project-card]"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {FEATURED_PROJECTS.map((project) => (
              <Link
                key={project.id}
                href={ROUTES.projects}
                data-project-card
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy/20 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-navy hover:shadow-md"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-light">
                  <Image
                    src={project.imageSrc}
                    alt={projectsT(`items.${project.translationKey}.alt`)}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    dir="ltr"
                    className="absolute top-3 start-3 rounded-md border border-navy/25 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-bold text-navy shadow-xs backdrop-blur-sm"
                  >
                    {project.slabSpec}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between border-t border-navy/10 p-4">
                  <div>
                    <p className="text-[11px] font-bold text-gold">
                      {projectsT(`items.${project.translationKey}.location`)}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold leading-snug text-navy">
                      {projectsT(`items.${project.translationKey}.title`)}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* 5. SHORT REEL / VIDEO SHOWCASE */}
      <section className="border-t border-navy/15 bg-surface-light py-16 text-ink sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow={homeT('reel.eyebrow')}
              title={homeT('reel.title')}
              subtitle={homeT('reel.subtitle')}
            />
          </ScrollReveal>

          <div className="mt-10">
            <ReelShowcase clips={reelClips} />
          </div>
        </div>
      </section>

      {/* 6. QUICK INSPECTION CTA BANNER */}
      <section className="bg-surface-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border-2 border-navy/25 bg-white px-6 py-12 text-navy shadow-md sm:px-12 sm:py-16">
            <div className="bg-architectural-grid pointer-events-none absolute inset-0" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  {homeT('ctaBanner.eyebrow')}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-4xl">
                  {homeT('ctaBanner.title')}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink/75">
                  {homeT('ctaBanner.subtitle')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-navy bg-navy px-6 py-3.5 text-sm font-bold text-surface-ivory transition-all hover:-translate-y-0.5 hover:bg-navy-deep"
                >
                  <WhatsAppIcon className="h-5 w-5 text-gold-light" />
                  <span>{homeT('ctaBanner.whatsappButton')}</span>
                </a>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-navy/30 bg-surface-ivory px-6 py-3.5 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
                >
                  <Phone className="h-4 w-4 text-navy" aria-hidden="true" />
                  <span>{homeT('ctaBanner.callButton')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
