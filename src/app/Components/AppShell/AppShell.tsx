'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/app/Components/Navbar/Navbar';
import Footer from '@/app/Components/Footer/Footer';
import LanguageSwitcher from '@/app/Components/LanguageSwitcher/LanguageSwitcher';
import { stripLocalePrefix } from '@/context/Locale/LocaleProvider';

export default function AppShell({ children }: { children: ReactNode }) {
  const path = stripLocalePrefix(usePathname());
  if (/^\/(admin|dashboard)(\/|$)/.test(path)) return <>{children}</>;
  const isAuth = /^\/(sign-in|sign-up|forgot-password|auth)(\/|$)/.test(path);
  return (
    <div className="site">
      {isAuth ? <LanguageSwitcher /> : <Navbar />}
      {children}
      <Footer />
    </div>
  );
}
