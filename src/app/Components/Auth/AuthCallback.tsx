'use client';

import { saveSession } from '@/lib/auth-storage';
import { homeFor } from '@/lib/redirect';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Page from '@/app/Components/Shared/Page';
import { localizePath, useLocale } from '@/context/Locale/LocaleProvider';
import { useToast } from '@/context/Toast/ToastProvider';

export default function AuthCallback() {
  const router = useRouter();
  const { locale, t } = useLocale();
  const notify = useToast();

  useEffect(() => {
    const params = new URLSearchParams(location.hash.replace(/^#/, ''));
    const token = params.get('token');
    const user = params.get('user');
    if (!token || !user) {
      notify(t('تعذر إتمام تسجيل الدخول، حاول تاني.'), 'error');
      router.replace(localizePath('/sign-in', locale));
      return;
    }
    try {
      const parsed = JSON.parse(atob(user.replace(/-/g, '+').replace(/_/g, '/')));
      saveSession(token, parsed);
      location.assign(localizePath(homeFor(parsed), locale));
    } catch {
      notify(t('تعذر إتمام تسجيل الدخول، حاول تاني.'), 'error');
      router.replace(localizePath('/sign-in', locale));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Page title="تسجيل الدخول">
      <section id="auth-section" className="d-flex align-items-center justify-content-center">
        <p className="text-secondary">{t('جارٍ إتمام تسجيل الدخول...')}</p>
      </section>
    </Page>
  );
}
