import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ROUTES, type AppLocale } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';
import { AboutPageContent } from '@/features/about/AboutPageContent';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale: locale as AppLocale,
    pageKey: 'about',
    pathname: ROUTES.about,
  });
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <AboutPageContent />;
}
