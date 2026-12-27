'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { translations } from '../i18n';

export type Locale = 'ar' | 'en';
interface LocaleState { locale: Locale; t: (text: string) => string }

const LocaleContext = createContext<LocaleState | null>(null);

export function localeFromPath(pathname: string): Locale {
  return /^\/en(?:\/|$)/.test(pathname) ? 'en' : 'ar';
}

export function localizePath(pathname: string, locale: Locale) {
  const path = pathname.replace(/^\/en(?=\/|$)/, '') || '/';
  return locale === 'en' ? (path === '/' ? '/en' : `/en${path}`) : path;
}

export function stripLocalePrefix(pathname: string) {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? '/';
  const locale = localeFromPath(pathname);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    const rtlStylesheet = document.getElementById('bootstrap-rtl') as HTMLLinkElement | null;
    if (rtlStylesheet) rtlStylesheet.disabled = locale === 'en';
  }, [locale]);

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
