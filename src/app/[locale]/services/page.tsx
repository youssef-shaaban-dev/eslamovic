import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ROUTES, type AppLocale } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';
import { ServicesPageContent } from '@/features/services/ServicesPageContent';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale: locale as AppLocale,
    pageKey: 'services',
    pathname: ROUTES.services,
  });
}

export default async function ServicesPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ServicesPageContent />;
}
