'use client';

import type { ReactNode } from 'react';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function AuthLayout({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  const { t } = useI18n();
  return (
    <section className="auth">
      <div className="auth-card">
        <LocaleLink href="/" className="brand-logo" dir="ltr">
          <img src="/assets/imgs/div.logo-icon.svg" alt="" className="logo-icon" /> Quick Gen
        </LocaleLink>
        <h1>{title || t('مرحباً بعودتك')}</h1>
        <p className="text-secondary">{text}</p>
        {children}
      </div>
    </section>
  );
}
