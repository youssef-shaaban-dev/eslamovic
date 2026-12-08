import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ROUTES, type AppLocale } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';
import { ContactPageContent } from '@/features/contact/ContactPageContent';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale: locale as AppLocale,
    pageKey: 'contact',
    pathname: ROUTES.contact,
  });
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ContactPageContent />;
}
