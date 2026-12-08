import { getTranslations } from 'next-intl/server';
import { MEDIA_REGISTRY } from '@/config/media';
import { PageHero } from '@/components/layout/PageHero';
import { ProjectsGallery } from './ProjectsGallery';

export async function ProjectsPageContent() {
  const t = await getTranslations('projects');
  const navT = await getTranslations('nav');

  return (
    <>
      <PageHero
        breadcrumbLabel={navT('projects')}
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        imageSrc={MEDIA_REGISTRY.projects.kitchenWaterfall}
        imageAlt={t('items.waterfallKitchen.alt')}
      />

      <section className="bg-surface-ivory py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsGallery />
        </div>
      </section>
    </>
  );
}
