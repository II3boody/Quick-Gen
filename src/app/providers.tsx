'use client';

import type { ReactNode } from 'react';
import AuthProvider from '@/context/Auth/AuthProvider';
import { LocaleProvider, type Locale } from '@/context/Locale/LocaleProvider';
import { ToastProvider } from '@/context/Toast/ToastProvider';
import AppShell from '@/app/Components/AppShell/AppShell';

export default function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <LocaleProvider locale={locale}>
      <ToastProvider>
        <AuthProvider><AppShell>{children}</AppShell></AuthProvider>
      </ToastProvider>
    </LocaleProvider>
  );
}
