'use client';

import { useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/config/site';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';

type ServiceOptionKey = 'slabs' | 'floors' | 'bathrooms' | 'stairs' | 'full';

const SERVICE_KEYS: ReadonlyArray<ServiceOptionKey> = [
  'slabs',
  'floors',
  'bathrooms',
  'stairs',
  'full',
];

export function InspectionForm() {
  const t = useTranslations('contact');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState<ServiceOptionKey>('slabs');
  const [area, setArea] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !phone.trim()) {
      setError(t('validationError'));
      return;
    }

    const lines = [
      t('whatsappFormPrefix'),
      `- ${t('fields.name')}: ${name.trim()}`,
      `- ${t('fields.phone')}: ${phone.trim()}`,
      city.trim() ? `- ${t('fields.city')}: ${city.trim()}` : null,
      `- ${t('fields.service')}: ${t(`serviceOptions.${service}`)}`,
      area.trim() ? `- ${t('fields.area')}: ${area.trim()}` : null,
      notes.trim() ? `- ${t('fields.notes')}: ${notes.trim()}` : null,
    ].filter(Boolean);

    const url = buildWhatsAppUrl(lines.join('\n'));
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-navy/20 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-navy">
        {t('formTitle')}
      </h2>
      <p className="mt-2 text-sm text-ink/75">{t('formSubtitle')}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="inspection-name"
            className="block text-xs font-semibold text-navy"
          >
            {t('fields.name')} *
          </label>
          <input
            id="inspection-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('fields.namePlaceholder')}
            className="mt-1.5 w-full rounded-xl border border-navy/15 bg-surface-ivory px-4 py-3 text-sm text-ink placeholder:text-slate-metallic focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inspection-phone"
            className="block text-xs font-semibold text-navy"
          >
            {t('fields.phone')} *
          </label>
          <input
            id="inspection-phone"
            type="tel"
            dir="ltr"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('fields.phonePlaceholder')}
            className="mt-1.5 w-full rounded-xl border border-navy/15 bg-surface-ivory px-4 py-3 text-sm text-ink placeholder:text-slate-metallic focus:border-gold focus:outline-none text-start"
          />
        </div>

        <div>
          <label
            htmlFor="inspection-city"
            className="block text-xs font-semibold text-navy"
          >
            {t('fields.city')}
          </label>
          <input
            id="inspection-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t('fields.cityPlaceholder')}
            className="mt-1.5 w-full rounded-xl border border-navy/15 bg-surface-ivory px-4 py-3 text-sm text-ink placeholder:text-slate-metallic focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="inspection-area"
            className="block text-xs font-semibold text-navy"
          >
            {t('fields.area')}
          </label>
          <input
            id="inspection-area"
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder={t('fields.areaPlaceholder')}
            className="mt-1.5 w-full rounded-xl border border-navy/15 bg-surface-ivory px-4 py-3 text-sm text-ink placeholder:text-slate-metallic focus:border-gold focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="inspection-service"
            className="block text-xs font-semibold text-navy"
          >
            {t('fields.service')}
          </label>
          <select
            id="inspection-service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceOptionKey)}
            className="mt-1.5 w-full rounded-xl border border-navy/15 bg-surface-ivory px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none"
          >
            {SERVICE_KEYS.map((key) => (
              <option key={key} value={key}>
                {t(`serviceOptions.${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="inspection-notes"
            className="block text-xs font-semibold text-navy"
          >
            {t('fields.notes')}
          </label>
          <textarea
            id="inspection-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={t('fields.notesPlaceholder')}
            className="mt-1.5 w-full rounded-xl border border-navy/15 bg-surface-ivory px-4 py-3 text-sm text-ink placeholder:text-slate-metallic focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {submitted && (
        <div
          role="status"
          className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{t('submittedNotice')}</span>
        </div>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-navy bg-navy px-6 py-3.5 text-sm font-bold text-surface-ivory shadow-sm transition-all hover:bg-navy-deep"
      >
        <WhatsAppIcon className="h-5 w-5 text-gold-light" />
        <span>{t('submitButton')}</span>
      </button>
    </form>
  );
}
