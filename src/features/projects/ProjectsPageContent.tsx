import { getTranslations } from 'next-intl/server';
import { HeroReveal } from '@/components/motion/GsapMotion';
import { ProjectsGallery } from './ProjectsGallery';

export async function ProjectsPageContent() {
  const t = await getTranslations('projects');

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

      <section className="bg-surface-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsGallery />
        </div>
      </section>
    </>
  );
}
