import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import {
  Alexandria,
  IBM_Plex_Sans_Arabic,
  Inter,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import { routing } from '@/i18n/routing';
import type { AppLocale } from '@/config/site';
import { LocalBusinessJsonLd } from '@/components/seo/LocalBusinessJsonLd';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import '../globals.css';

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-ar-display',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ar-body',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-en-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-en-body',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages({ locale });

  const typedLocale = locale as AppLocale;
  const dir = typedLocale === 'ar' ? 'rtl' : 'ltr';
  const fontVariables = [
    alexandria.variable,
    ibmPlexArabic.variable,
    plusJakarta.variable,
    inter.variable,
  ].join(' ');

  const activeFontVars =
    typedLocale === 'ar'
      ? {
          '--font-active-display': 'var(--font-ar-display)',
          '--font-active-body': 'var(--font-ar-body)',
        }
      : {
          '--font-active-display': 'var(--font-en-display)',
          '--font-active-body': 'var(--font-en-body)',
        };

  return (
    <html
      lang={typedLocale}
      dir={dir}
      data-scroll-behavior="smooth"
      className={`${fontVariables} antialiased`}
      style={activeFontVars as React.CSSProperties}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-surface-ivory text-ink selection:bg-gold selection:text-navy"
      >
        <LocalBusinessJsonLd locale={typedLocale} />
        <NextIntlClientProvider locale={typedLocale} messages={messages}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
