'use client';

import { createContext, PropsWithChildren, useContext } from 'react';

import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries';

type TI18nContext = { locale: Locale; dict: Dictionary };

const I18nContext = createContext<TI18nContext | null>(null);

export const I18nProvider = ({
  locale,
  dict,
  children,
}: PropsWithChildren<TI18nContext>) => (
  <I18nContext.Provider value={{ locale, dict }}>
    {children}
  </I18nContext.Provider>
);

export const useI18n = () => {
  const context = useContext(I18nContext);

  if (context === null) {
    throw new Error('useI18n must be used within an I18nProvider');
  }

  return context;
};
