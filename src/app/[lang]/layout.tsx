import '@/styles/globals.css';

import { PropsWithChildren } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ActiveSectionProvider } from '@/components/active-section-provider';
import { I18nProvider } from '@/components/i18n-provider';
import { MotionProvider } from '@/components/motion-provider';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/toaster';
import { defaultLocale, isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { fonts } from '@/lib/fonts';
import { siteConfig } from '@/lib/site-config';
import { cn } from '@/lib/utils';

type TParams = { params: { lang: string } };

export const dynamicParams = false;

export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const generateMetadata = ({ params }: TParams): Metadata => {
  if (!isLocale(params.lang)) return {};

  const { meta } = getDictionary(params.lang);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: meta.title,
      template: `%s | ${meta.title}`,
    },
    description: meta.description,
    keywords: siteConfig.keywords,
    robots: { index: true, follow: true },
    alternates: {
      canonical: `/${params.lang}`,
      languages: {
        ...Object.fromEntries(locales.map((locale) => [locale, `/${locale}`])),
        'x-default': `/${defaultLocale}`,
      },
    },
    openGraph: {
      type: 'website',
      url: `/${params.lang}`,
      title: meta.title,
      description: meta.description,
      locale: params.lang === 'tr' ? 'tr_TR' : 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
    icons: {
      icon: '/favicon/favicon.ico',
      shortcut: '/favicon/favicon-16x16.png',
      apple: '/favicon/apple-touch-icon.png',
    },
    verification: {
      google: siteConfig.googleSiteVerificationId,
    },
  };
};

const RootLayout = ({ children, params }: PropsWithChildren<TParams>) => {
  if (!isLocale(params.lang)) notFound();

  const dict = getDictionary(params.lang);

  return (
    <html lang={params.lang} suppressHydrationWarning>
      <body className={cn('min-h-screen font-sans', fonts)}>
        <I18nProvider locale={params.lang} dict={dict}>
          <ThemeProvider attribute="class">
            <MotionProvider>
              <ActiveSectionProvider>
                {children}
                <Toaster position="bottom-left" />
              </ActiveSectionProvider>
            </MotionProvider>
          </ThemeProvider>
        </I18nProvider>
      </body>
    </html>
  );
};

export default RootLayout;
