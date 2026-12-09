export const locales = ['en', 'tr'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

/** Cookie that stores the language the visitor picked manually. */
export const localeCookieName = 'NEXT_LOCALE';

export const isLocale = (value: string | undefined): value is Locale =>
  locales.includes(value as Locale);

export const cvPaths: Record<Locale, string> = {
  en: '/cv/Ahmet_Melih_Temiz_CV_EN.pdf',
  tr: '/cv/Ahmet_Melih_Temiz_CV_TR.pdf',
};
