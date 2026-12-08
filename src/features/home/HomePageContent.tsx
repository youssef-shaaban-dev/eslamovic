import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import {
  ArrowRight,
  Layers,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { MEDIA_REGISTRY } from '@/config/media';
import { buildTelUrl, buildWhatsAppUrl, ROUTES } from '@/config/site';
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

  const highlights = [
    { icon: Ruler, text: homeT('valueProp.highlights.0') },
    { icon: Sparkles, text: homeT('valueProp.highlights.1') },
    { icon: ShieldCheck, text: homeT('valueProp.highlights.2') },
  ];

  const stackedGalleryStrips = [
    {
      src: MEDIA_REGISTRY.home.heroImage,
      alt: homeT('hero.heroImageAlt'),
    },
    {
      src: MEDIA_REGISTRY.projects.bathroomSlate,
      alt: projectsT('items.slateSpaBath.alt'),
    },
    {
      src: MEDIA_REGISTRY.home.craftsmanshipImage,
      alt: homeT('standards.imageAlt'),
    },
  ];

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
      {/* 1. ARCHITECTURAL ROUNDED HERO + FLOATING SPECIALTY BAR */}
      <section className="bg-surface-ivory pb-12 pt-5 sm:pb-16 sm:pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative min-h-[430px] overflow-hidden rounded-3xl border border-navy/20 bg-surface-light shadow-xl sm:min-h-[500px] lg:min-h-[540px]">
            <Image
              src={MEDIA_REGISTRY.home.heroImage}
              alt={homeT('hero.heroImageAlt')}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
            {/* Balanced readability scrim over the center of the hero photo */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/55 to-ink/70" />

            <div className="relative z-10 flex min-h-[430px] flex-col items-center justify-center px-5 py-14 text-center sm:min-h-[500px] sm:px-10 lg:min-h-[540px]">
              <HeroReveal className="mx-auto max-w-3xl space-y-5">
                <div
                  data-hero-animate
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-xs font-bold tracking-wider text-surface-ivory backdrop-blur-md"
                >
                  <span className="h-2 w-2 rounded-full bg-gold-light" aria-hidden="true" />
                  <span>{homeT('hero.eyebrow')}</span>
                </div>

                <h1
                  data-hero-animate
                  className="font-display text-3xl font-extrabold leading-[1.2] tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.35rem]"
                >
                  {homeT('hero.title')}
                </h1>

                <p
                  data-hero-animate
                  className="mx-auto max-w-2xl text-sm leading-relaxed text-surface-ivory/95 sm:text-lg"
                >
                  {homeT('hero.subtitle')}
                </p>

                <div
                  data-hero-animate
                  className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-navy shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>{homeT('hero.primaryCta')}</span>
                  </a>

                  <Link
                    href={ROUTES.projects}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/15 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition-colors hover:bg-white/25"
                  >
                    <span>{homeT('hero.secondaryCta')}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </HeroReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY ESLAMÓVIĆ — EDITORIAL SPLIT + 3 STACKED ARCHITECTURAL IMAGE STRIPS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Start Column: Story, Icon Highlights & Dual CTAs */}
            <div className="space-y-6 lg:col-span-6">
              <SectionHeading
                eyebrow={homeT('valueProp.eyebrow')}
                title={homeT('valueProp.title')}
                subtitle={homeT('valueProp.description')}
              />

              <ul className="space-y-4 pt-1">
                {highlights.map(({ icon: Icon, text }, idx) => (
                  <li key={idx} className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-gold/15 text-navy">
                      <Icon className="h-4 w-4 text-navy" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-semibold text-navy sm:text-base">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={ROUTES.services}
                  className="inline-flex items-center gap-2 rounded-xl border border-navy bg-navy px-6 py-3 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
                >
                  <span>{homeT('valueProp.exploreServices')}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-navy/30 bg-white px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
                >
                  <WhatsAppIcon className="h-4 w-4 text-gold" />
                  <span>{homeT('valueProp.whatsappNow')}</span>
                </a>
              </div>
            </div>

            {/* End Column: 3 Stacked Panoramic Rounded Image Strips */}
            <div className="space-y-4 lg:col-span-6">
              {stackedGalleryStrips.map((strip, idx) => (
                <div
                  key={idx}
                  className="relative h-32 w-full overflow-hidden rounded-2xl border border-navy/20 bg-surface-light shadow-xs sm:h-36"
                >
                  <Image
                    src={strip.src}
                    alt={strip.alt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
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

          <ScrollReveal
            staggerSelector="[data-standard-card]"
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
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
