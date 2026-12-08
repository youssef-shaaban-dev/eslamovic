'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Layers, Bath, Sparkles, Ruler, Phone, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { buildTelUrl, buildWhatsAppUrl, ROUTES, SITE_CONFIG } from '@/config/site';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

type SpecialtyKey = 'slabs' | 'bathrooms' | 'stairs' | 'prep';

const SPECIALTY_ITEMS: ReadonlyArray<{
  key: SpecialtyKey;
  icon: typeof Layers;
}> = [
  { key: 'slabs', icon: Layers },
  { key: 'bathrooms', icon: Bath },
  { key: 'stairs', icon: Sparkles },
  { key: 'prep', icon: Ruler },
];

export function HeroSpecialtyBar() {
  const homeT = useTranslations('home');
  const servicesT = useTranslations('services');
  const [selected, setSelected] = useState<SpecialtyKey>('slabs');

  const selectedLabel = homeT(`hero.tabs.${selected}.label`);
  const selectedHint = homeT(`hero.tabs.${selected}.hint`);
  const whatsappHref = buildWhatsAppUrl(
    servicesT('whatsappTemplate', { serviceName: selectedLabel })
  );
  const telHref = buildTelUrl();

  return (
    <div className="relative z-10 mx-auto -mt-12 max-w-5xl px-3 sm:-mt-16 sm:px-6">
      <div className="rounded-2xl border border-navy/20 bg-white p-3 shadow-xl sm:p-5">
        {/* 4 Selectable Specialty Tabs */}
        <div
          role="tablist"
          aria-label={homeT('hero.tabsLabel')}
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {SPECIALTY_ITEMS.map(({ key, icon: Icon }) => {
            const isActive = selected === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(key)}
                className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  isActive
                    ? 'border border-navy/30 bg-surface-ivory text-navy shadow-2xs'
                    : 'border border-transparent bg-surface-light/70 text-ink/70 hover:bg-surface-light hover:text-navy'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-gold' : 'text-navy/60'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{homeT(`hero.tabs.${key}.label`)}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Action Row */}
        <div className="mt-3 flex flex-col items-stretch justify-between gap-3 rounded-xl border border-navy/10 bg-surface-ivory/80 p-3 sm:flex-row sm:items-center sm:px-4">
          <p className="text-xs font-medium text-ink/80 sm:text-sm">
            {selectedHint}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={telHref}
              className="inline-flex items-center gap-1.5 rounded-xl border border-navy/25 bg-white px-3.5 py-2.5 text-xs font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span dir="ltr">{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <Link
              href={ROUTES.projects}
              className="inline-flex items-center gap-1.5 rounded-xl border border-navy/25 bg-white px-3.5 py-2.5 text-xs font-bold text-navy transition-colors hover:border-navy hover:bg-navy/5"
            >
              <span>{homeT('hero.secondaryCta')}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-navy bg-navy px-4 py-2.5 text-xs font-bold text-surface-ivory transition-colors hover:bg-navy-deep sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-gold-light" />
              <span>{homeT('hero.primaryCta')}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
