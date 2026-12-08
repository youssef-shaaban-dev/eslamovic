import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { ROUTES, type AppLocale } from '@/config/site';
import { buildPageMetadata } from '@/lib/seo';
import { ProjectsPageContent } from '@/features/projects/ProjectsPageContent';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata({
    locale: locale as AppLocale,
    pageKey: 'projects',
    pathname: ROUTES.projects,
  });
}

export default async function ProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <ProjectsPageContent />;
}
