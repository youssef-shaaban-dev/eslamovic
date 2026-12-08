import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ShieldCheck } from 'lucide-react';
import { MEDIA_REGISTRY } from '@/config/media';
import { HeroReveal, ScrollReveal } from '@/components/motion/GsapMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';

export async function AboutPageContent() {
  const t = await getTranslations('about');

  const storyParagraphs = [0, 1].map((idx) => t(`storyParagraphs.${idx}`));
  const workflowSteps = [0, 1, 2, 3, 4].map((idx) => ({
    step: t(`workflowSteps.${idx}.step`),
    title: t(`workflowSteps.${idx}.title`),
    description: t(`workflowSteps.${idx}.description`),
  }));
  const guarantees = [0, 1, 2].map((idx) => ({
    title: t(`guarantees.${idx}.title`),
    description: t(`guarantees.${idx}.description`),
  }));

  return (
    <>
      <section className="relative overflow-hidden border-b border-navy/15 bg-surface-light py-14 text-navy sm:py-20">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <HeroReveal className="max-w-3xl">
            <div
              data-hero-animate
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-navy"
            >
              <span className="h-px w-8 bg-gold" aria-hidden="true" />
              <span>{t('eyebrow')}</span>
            </div>
            <h1
              data-hero-animate
              className="mt-3 font-display text-3xl font-extrabold leading-tight text-navy sm:text-5xl"
            >
              {t('title')}
            </h1>
            <p
              data-hero-animate
              className="mt-4 text-base leading-relaxed text-ink/75 sm:text-lg"
            >
              {t('subtitle')}
            </p>
          </HeroReveal>
        </div>
      </section>

      {/* Contractor Story */}
      <section className="bg-surface-ivory py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ScrollReveal className="space-y-5 lg:col-span-6">
            <h2 className="font-display text-2xl font-bold text-navy sm:text-4xl">
              {t('storyTitle')}
            </h2>
            {storyParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-ink/80 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-navy/25 bg-white shadow-lg">
              <Image
                src={MEDIA_REGISTRY.home.craftsmanshipImage}
                alt={t('imageAlt')}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Step-by-Step Execution Workflow */}
      <section className="border-y border-navy/15 bg-surface-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow={t('eyebrow')}
              title={t('workflowTitle')}
              subtitle={t('workflowSubtitle')}
            />
          </ScrollReveal>

          <ScrollReveal
            staggerSelector="[data-step-card]"
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {workflowSteps.map((item) => (
              <article
                key={item.step}
                data-step-card
                className="flex flex-col rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs transition-colors hover:border-navy"
              >
                <span className="font-display text-2xl font-extrabold text-gold">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {item.description}
                </p>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Quality Guarantees (Light Surface + Navy Borders) */}
      <section className="bg-surface-ivory py-16 text-ink sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow={t('eyebrow')}
              title={t('guaranteesTitle')}
            />
          </ScrollReveal>

          <ScrollReveal
            staggerSelector="[data-guarantee-card]"
            className="mt-10 grid gap-6 md:grid-cols-3"
          >
            {guarantees.map((item, idx) => (
              <article
                key={idx}
                data-guarantee-card
                className="rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs transition-colors hover:border-navy sm:p-8"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                  <ShieldCheck className="h-5 w-5 text-gold" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/75">
                  {item.description}
                </p>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
