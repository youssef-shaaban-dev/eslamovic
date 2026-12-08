import { getTranslations } from 'next-intl/server';
import { Phone, ArrowUpRight } from 'lucide-react';
import { buildTelUrl, buildWhatsAppUrl, SITE_CONFIG } from '@/config/site';
import { HeroReveal } from '@/components/motion/GsapMotion';
import { FacebookIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { InspectionForm } from './InspectionForm';

export async function ContactPageContent() {
  const brandT = await getTranslations('brand');
  const t = await getTranslations('contact');

  const whatsappHref = buildWhatsAppUrl(brandT('whatsappDefaultMessage'));
  const telHref = buildTelUrl();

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
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-xl font-bold text-navy">
              {t('directChannelsTitle')}
            </h2>

            {/* WhatsApp Direct */}
            <div className="rounded-2xl border-2 border-navy/30 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                  <WhatsAppIcon className="h-5 w-5 text-gold" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  {t('whatsappCardTitle')}
                </h3>
              </div>
              <p className="mt-2.5 text-sm text-ink/75">
                {t('whatsappCardDesc')}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-between rounded-xl border border-navy bg-navy px-5 py-3 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
              >
                <span>{t('whatsappButton')}</span>
                <ArrowUpRight className="h-4 w-4 text-gold-light rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </div>

            {/* Direct Phone Call */}
            <div className="rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                  <Phone className="h-5 w-5 text-navy" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  {t('callCardTitle')}
                </h3>
              </div>
              <p className="mt-2.5 text-sm text-ink/75">
                {t('callCardDesc')}
              </p>
              <a
                href={telHref}
                className="mt-5 inline-flex w-full items-center justify-between rounded-xl border border-navy/25 bg-surface-ivory px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span>{t('callButton')}</span>
                <span dir="ltr" className="font-mono text-gold">
                  {SITE_CONFIG.phoneDisplay}
                </span>
              </a>
            </div>

            {/* Facebook Page */}
            <div className="rounded-2xl border border-navy/20 bg-white p-6 shadow-2xs">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-navy/20 bg-surface-ivory text-navy">
                  <FacebookIcon className="h-5 w-5 text-navy" />
                </span>
                <h3 className="font-display text-lg font-bold text-navy">
                  {t('facebookCardTitle')}
                </h3>
              </div>
              <p className="mt-2.5 text-sm text-ink/75">
                {t('facebookCardDesc')}
              </p>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-between rounded-xl border border-navy/25 bg-surface-ivory px-5 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
              >
                <span>{t('facebookButton')}</span>
                <ArrowUpRight className="h-4 w-4 text-gold rtl:-scale-x-100" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Inspection Form */}
          <div className="lg:col-span-7">
            <InspectionForm />
          </div>
        </div>
      </section>
    </>
  );
}
