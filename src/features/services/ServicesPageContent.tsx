import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { CheckCircle2 } from 'lucide-react';
import { MEDIA_REGISTRY } from '@/config/media';
import { buildWhatsAppUrl } from '@/config/site';
import { HeroReveal, ScrollReveal } from '@/components/motion/GsapMotion';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

const SERVICE_IMAGE_MAP = [
  MEDIA_REGISTRY.services.slabs,
  MEDIA_REGISTRY.services.ceramic,
  MEDIA_REGISTRY.services.bathroomsKitchens,
  MEDIA_REGISTRY.services.stairsMiter,
  MEDIA_REGISTRY.services.surfacePrep,
] as const;

export async function ServicesPageContent() {
  const t = await getTranslations('services');

  const services = [0, 1, 2, 3, 4].map((idx) => {
    const title = t(`items.${idx}.title`);
    return {
      id: t(`items.${idx}.id`),
      code: t(`items.${idx}.code`),
      title,
      description: t(`items.${idx}.description`),
      imageAlt: t(`items.${idx}.imageAlt`),
      imageSrc: SERVICE_IMAGE_MAP[idx],
      specs: [0, 1, 2].map((specIdx) => t(`items.${idx}.specs.${specIdx}`)),
      whatsappHref: buildWhatsAppUrl(
        t('whatsappTemplate', { serviceName: title })
      ),
    };
  });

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

      <section className="bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {services.map((service, index) => {
            const reverseOrder = index % 2 === 1;
            return (
              <ScrollReveal
                key={service.id}
                className="overflow-hidden rounded-3xl border border-navy/20 bg-white shadow-xs transition-colors hover:border-navy/45"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  <div
                    className={`relative min-h-[260px] border-b border-navy/15 bg-surface-light lg:col-span-5 lg:border-b-0 ${
                      reverseOrder
                        ? 'lg:order-2 lg:border-s lg:border-navy/15'
                        : 'lg:border-e lg:border-navy/15'
                    }`}
                  >
                    <Image
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      fill
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    <span className="absolute top-4 start-4 rounded-lg border border-navy/25 bg-white/95 px-3 py-1 font-mono text-xs font-bold text-navy shadow-xs backdrop-blur-sm">
                      {service.code}
                    </span>
                  </div>

                  <div
                    className={`flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 ${
                      reverseOrder ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
                        {service.title}
                      </h2>
                      <p className="mt-3 text-base leading-relaxed text-ink/75">
                        {service.description}
                      </p>

                      <ul className="mt-6 space-y-2.5">
                        {service.specs.map((spec, specIdx) => (
                          <li
                            key={specIdx}
                            className="flex items-start gap-2.5 text-sm font-medium text-ink/85"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                              aria-hidden="true"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-navy/15 pt-6">
                      <a
                        href={service.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 rounded-xl border border-navy bg-navy px-5 py-3 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
                      >
                        <WhatsAppIcon className="h-4 w-4 text-gold-light" />
                        <span>{t('inquireCta')}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
