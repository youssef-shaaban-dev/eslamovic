'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, Play, X, Maximize2 } from 'lucide-react';
import {
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem,
} from './data/projects';

type FilterKey = 'all' | ProjectCategory;

const FILTER_KEYS: ReadonlyArray<FilterKey> = [
  'all',
  'porcelain',
  'bathrooms',
  'living',
  'commercial',
];

export function ProjectsGallery() {
  const t = useTranslations('projects');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects = useMemo<ReadonlyArray<ProjectItem>>(() => {
    if (activeFilter === 'all') return PROJECTS_DATA;
    return PROJECTS_DATA.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const activeProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrevious = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev - 1 + filteredProjects.length) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredProjects.length === 0) return null;
      return (prev + 1) % filteredProjects.length;
    });
  }, [filteredProjects.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, closeModal, showPrevious, showNext]);

  return (
    <div>
      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="Project categories"
        className="flex flex-wrap items-center gap-2.5"
      >
        {FILTER_KEYS.map((key) => {
          const isActive = activeFilter === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveFilter(key);
                setSelectedIndex(null);
              }}
              className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                isActive
                  ? 'border border-navy bg-navy text-surface-ivory shadow-xs'
                  : 'border border-navy/20 bg-white text-navy hover:border-navy hover:bg-navy/5'
              }`}
            >
              {t(`filters.${key}`)}
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      {filteredProjects.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-navy/15 bg-surface-light p-8 text-center text-sm text-ink/70">
          {t('emptyState')}
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-navy/20 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-navy hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`${t('openLightbox')}: ${t(`items.${project.translationKey}.title`)}`}
                className="relative block aspect-[4/3] w-full overflow-hidden border-b border-navy/15 bg-surface-light text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                {project.mediaType === 'video' && project.videoSrc ? (
                  <video
                    src={project.videoSrc}
                    poster={project.posterSrc ?? project.imageSrc}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <Image
                    src={project.imageSrc}
                    alt={t(`items.${project.translationKey}.alt`)}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}

                {/* Top Badges */}
                <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                  <span
                    dir="ltr"
                    className="rounded-md border border-navy/25 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-bold text-navy shadow-xs backdrop-blur-sm"
                  >
                    {project.slabSpec}
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-md border border-navy/25 bg-white/95 px-2.5 py-1 text-[11px] font-bold text-navy shadow-xs backdrop-blur-sm">
                    {project.mediaType === 'video' ? (
                      <>
                        <Play className="h-3 w-3 text-gold" aria-hidden="true" />
                        <span>{t('mediaBadges.video')}</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="h-3 w-3 text-gold" aria-hidden="true" />
                        <span>{t('mediaBadges.photo')}</span>
                      </>
                    )}
                  </span>
                </div>

                {project.mediaType === 'video' && (
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold bg-white/95 text-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-5 w-5 ms-0.5" aria-hidden="true" />
                    </span>
                  </span>
                )}
              </button>

              <div className="p-5">
                <p className="text-xs font-bold text-gold">
                  {t(`items.${project.translationKey}.location`)}
                </p>
                <h2 className="mt-1 font-display text-lg font-bold text-navy">
                  {t(`items.${project.translationKey}.title`)}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  {t(`items.${project.translationKey}.description`)}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Fast Lightbox Modal (Light Architectural Frame + Navy Borders) */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(`items.${activeProject.translationKey}.title`)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border-2 border-navy/30 bg-white text-navy shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-navy/15 bg-surface-ivory px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span
                  dir="ltr"
                  className="rounded border border-navy/25 bg-white px-2 py-0.5 font-mono text-xs font-bold text-navy"
                >
                  {activeProject.slabSpec}
                </span>
                <span className="text-xs font-medium text-ink/75">
                  {t(`items.${activeProject.translationKey}.location`)}
                </span>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label={t('closeLightbox')}
                className="rounded-lg border border-navy/25 bg-white p-1.5 text-navy transition-colors hover:border-navy hover:bg-navy hover:text-surface-ivory"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Media Viewport */}
            <div className="relative aspect-video w-full bg-surface-light">
              {activeProject.mediaType === 'video' && activeProject.videoSrc ? (
                <video
                  key={activeProject.id}
                  src={activeProject.videoSrc}
                  poster={activeProject.posterSrc ?? activeProject.imageSrc}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={activeProject.imageSrc}
                  alt={t(`items.${activeProject.translationKey}.alt`)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              )}

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label={t('previousItem')}
                    className="absolute start-3 top-1/2 -translate-y-1/2 rounded-full border border-navy/30 bg-white/95 p-2.5 text-navy shadow-md transition-colors hover:bg-navy hover:text-surface-ivory"
                  >
                    <ChevronLeft className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label={t('nextItem')}
                    className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full border border-navy/30 bg-white/95 p-2.5 text-navy shadow-md transition-colors hover:bg-navy hover:text-surface-ivory"
                  >
                    <ChevronRight className="h-5 w-5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="border-t border-navy/15 bg-white p-5 sm:p-6">
              <h3 className="font-display text-lg font-bold text-navy sm:text-xl">
                {t(`items.${activeProject.translationKey}.title`)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75">
                {t(`items.${activeProject.translationKey}.description`)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
