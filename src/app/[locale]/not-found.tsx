import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ROUTES } from '@/config/site';

export default function LocaleNotFound() {
  const navT = useTranslations('nav');

  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-surface-ivory px-4 py-20 text-center">
      <div className="max-w-md space-y-5">
        <p className="font-mono text-sm font-bold text-gold">404</p>
        <h1 className="font-display text-3xl font-extrabold text-navy">
          Eslamóvić — Porcelain Installation
        </h1>
        <Link
          href={ROUTES.home}
          className="inline-flex items-center justify-center rounded-xl bg-navy px-6 py-3 text-sm font-bold text-gold-light transition-colors hover:bg-gold hover:text-navy"
        >
          {navT('home')}
        </Link>
      </div>
    </section>
  );
}
