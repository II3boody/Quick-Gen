'use client';

import AuthLayout from '@/app/Components/Auth/AuthLayout';
import Page from '@/app/Components/Shared/Page';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useLocale } from '@/context/Locale/LocaleProvider';
import { useEffect, type FormEvent } from 'react';
import useAuth from '@/context/Auth/useAuth';
import { useToast } from '@/context/Toast/ToastProvider';
import SocialButtons from '@/app/Components/Auth/SocialButtons';
import PasswordField from '@/app/Components/Auth/PasswordField';

export default function SignIn() {
  const { locale, t } = useLocale();
  const notify = useToast();
  const { signIn } = useAuth();
  useEffect(() => {
    const error = new URLSearchParams(location.search).get('authError');
    if (!error) return;
    const messages: Record<string, string> = {
      google_not_configured: t('تسجيل الدخول بـ Google لسه مش متفعل، سجل بالبريد الإلكتروني.'),
      github_not_configured: t('تسجيل الدخول بـ GitHub لسه مش متفعل، سجل بالبريد الإلكتروني.'),
      oauth_no_email: t('الحساب ده مفيهوش بريد إلكتروني متاح، سجل بالبريد الإلكتروني.'),
      account_disabled: t('الحساب ده موقوف، تواصل مع الإدارة.'),
      oauth_failed: t('تعذر إتمام تسجيل الدخول، حاول تاني.'),
    };
    notify(messages[error] ?? messages.oauth_failed, 'error');
    const url = new URL(location.href);
    url.searchParams.delete('authError');
    history.replaceState(null, '', url);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const error = await signIn(data.email, data.password, data.remember === 'on');
    if (error) return notify(error, 'error');
    // GuestGuard redirects as soon as the user is set.
  };
  return (
    <Page title="تسجيل الدخول">
<AuthLayout title={t('مرحباً بعودتك')} text={t('واصل رحلتك في تعلم الذكاء الاصطناعي')}>
<SocialButtons />
<div className="divider">{t('أو تابع بالبريد الإلكتروني')}</div>
<form onSubmit={submit}>
              <div className="mb-3">
                <label className="mb-2 small">{t('البريد الإلكتروني')}</label>
                <div className="input-group-custom">
                  <input type="email" name="email" required className="form-control" placeholder="you@example.com" />{' '}
<i className="fa-regular fa-envelope"></i>
                </div>
              </div>
              <div className="mb-3">
                <label className="mb-2 small">{t('كلمة المرور')}</label>
                <PasswordField name="password" />
              </div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="remember" name="remember" />{' '}
<label className="form-check-label text-secondary small" htmlFor="remember">{t('تذكرني')}</label>
                </div>
                <LocaleLink href="/forgot-password" className="primary-text text-decoration-none small">{t('نسيت كلمة المرور؟')}</LocaleLink>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 mb-4">
                {t('تسجيل الدخول')} <i className="fa-solid fa-arrow-left me-2"></i>
              </button>
            </form>
            <p className="text-center text-secondary small">{t('ليس لديك حساب؟')} <LocaleLink href="/sign-up" className="primary-text text-decoration-none">{t('سجّل الآن')}</LocaleLink></p>
</AuthLayout>

    </Page>
  );
}
