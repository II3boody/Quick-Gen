'use client';

import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import en from '../../../messages/en.json';
import type { Locale } from '@/i18n/routing';

export type { Locale };
const translations: Record<string, string> = en;
interface LocaleState { locale: Locale; t: (text: string) => string }

const LocaleContext = createContext<LocaleState | null>(null);

export function localizePath(pathname: string, locale: Locale) {
  const path = pathname.replace(/^\/(?:ar|en)(?=\/|$)/, '') || '/';
  return locale === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path;
}

export function stripLocalePrefix(pathname: string) {
  return pathname.replace(/^\/(?:ar|en)(?=\/|$)/, '') || '/';
}

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = useCallback((text: string) => locale === 'en' ? translations[text] ?? text : text, [locale]);
  const value = useMemo(() => ({ locale, t }), [locale, t]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('useLocale must be used inside LocaleProvider');
  return context;
}

export const useI18n = useLocale;
