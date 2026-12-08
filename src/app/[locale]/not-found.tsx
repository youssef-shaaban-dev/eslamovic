import { useTranslations } from 'next-intl';
import { ArrowRight, Compass } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { ROUTES } from '@/config/site';

export default function LocaleNotFound() {
  const t = useTranslations('notFound');

  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-surface-ivory px-4 py-20 text-center">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-xl rounded-3xl border border-navy/20 bg-white p-8 shadow-sm sm:p-12">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-navy/20 bg-surface-ivory text-navy">
          <Compass className="h-7 w-7 text-gold" aria-hidden="true" />
        </div>

        <p className="mt-5 font-mono text-sm font-bold tracking-[0.2em] text-gold">
          {t('code')} — {t('eyebrow')}
        </p>

        <h1 className="mt-3 font-display text-2xl font-extrabold text-navy sm:text-4xl">
          {t('title')}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-ink/75 sm:text-base">
          {t('description')}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={ROUTES.home}
            className="inline-flex items-center gap-2 rounded-xl border border-navy bg-navy px-6 py-3 text-sm font-bold text-surface-ivory transition-colors hover:bg-navy-deep"
          >
            <span>{t('homeCta')}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>

          <Link
            href={ROUTES.projects}
            className="inline-flex items-center gap-2 rounded-xl border border-navy/25 bg-surface-ivory px-6 py-3 text-sm font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
          >
            <span>{t('projectsCta')}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
