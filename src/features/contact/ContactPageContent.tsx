import { getTranslations } from 'next-intl/server';
import { Phone, ArrowUpRight, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { HeroReveal, ScrollReveal } from '@/components/motion/GsapMotion';
import { FacebookIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

export async function ContactPageContent() {
  const brandT = await getTranslations('brand');
  const t = await getTranslations('contact');

  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));
  const telHref = buildTelUrl();

  const inspectionSteps = [0, 1, 2].map((idx) => ({
    title: t(`inspectionSteps.${idx}.title`),
    description: t(`inspectionSteps.${idx}.description`),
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

      {/* Direct Channels Grid (No Forms — Instant WhatsApp, Phone & Facebook) */}
      <section className="bg-surface-ivory py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-navy sm:text-3xl">
            {t('directChannelsTitle')}
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* WhatsApp Direct */}
            <article className="flex flex-col justify-between rounded-2xl border-2 border-navy/30 bg-white p-6 shadow-sm sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                    <WhatsAppIcon className="h-5 w-5 text-gold" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {t('whatsappCardTitle')}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {t('whatsappCardDesc')}
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-between rounded-xl border border-navy bg-navy px-5 py-3 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
              >
                <span>{t('whatsappButton')}</span>
                <ArrowUpRight className="h-4 w-4 text-gold-light rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </article>

            {/* Direct Phone Call */}
            <article className="flex flex-col justify-between rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                    <Phone className="h-5 w-5 text-navy" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {t('callCardTitle')}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {t('callCardDesc')}
                </p>
              </div>

              <a
                href={telHref}
                className="mt-6 inline-flex w-full items-center justify-between rounded-xl border border-navy/25 bg-surface-ivory px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span>{t('callButton')}</span>
                <span dir="ltr" className="font-mono text-gold">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </a>
            </article>

            {/* Facebook Page */}
            <article className="flex flex-col justify-between rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs sm:p-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                    <FacebookIcon className="h-5 w-5 text-navy" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-navy">
                    {t('facebookCardTitle')}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {t('facebookCardDesc')}
                </p>
              </div>

              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-between rounded-xl border border-navy/25 bg-surface-ivory px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span>{t('facebookButton')}</span>
                <ArrowUpRight className="h-4 w-4 text-gold rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </article>
          </div>

          {/* Service Areas & Direct Inspection Protocol */}
          <ScrollReveal className="mt-12 rounded-3xl border border-navy/20 bg-white p-6 shadow-2xs sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="space-y-4 lg:col-span-5">
                <h2 className="font-display text-2xl font-bold text-navy">
                  {t('inspectionGuideTitle')}
                </h2>
                <div className="flex items-start gap-3 text-sm text-ink/80">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{t('serviceAreaDetail')}</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-ink/80">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span>{t('workingHours')}</span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
                {inspectionSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-navy/15 bg-surface-ivory p-5"
                  >
                    <CheckCircle2 className="h-5 w-5 text-gold" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-base font-bold text-navy">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink/75">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
