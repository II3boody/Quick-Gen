'use client';

import AuthLayout from '@/app/Components/Auth/AuthLayout';
import { useRouter } from 'next/navigation';
import Page from '@/app/Components/Shared/Page';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import type { FormEvent } from 'react';
import useAuth from '@/context/Auth/useAuth';
import { useToast } from '@/context/Toast/ToastProvider';
import SocialButtons from '@/app/Components/Auth/SocialButtons';
import { localizePath, useLocale } from '@/context/Locale/LocaleProvider';
import PasswordField from '@/app/Components/Auth/PasswordField';

export default function SignUp() {
  const router = useRouter();
  const { locale, t } = useLocale();
  const notify = useToast();
  const { signUp } = useAuth();
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const error = await signUp(data.name, data.email, data.password);
    if (error) return notify(error, 'error');
    notify(t('تم إنشاء الحساب، سجل دخولك الآن.'), 'success');
    router.push(localizePath('/sign-in', locale));
  };
  return (
    <Page title="تسجيل حساب جديد">
<AuthLayout title={t('ابدأ الآن')} text={t('أنشئ حسابك لتبدأ رحلة التعلم')}>
<SocialButtons />
<div className="divider">{t('أو تابع بالبريد الإلكتروني')}</div>
<form onSubmit={submit}>
              <div className="mb-3">
                <label className="mb-2 small d-block">{t('الاسم الكامل')}</label>
                <div className="input-group-custom">
                  <input type="text" name="name" required className="form-control" placeholder={t('احمد محمد علي')} />{' '}
<i className="fa-regular fa-user"></i>
                </div>
              </div>
              <div className="mb-3">
                <label className="mb-2 small d-block">{t('البريد الإلكتروني')}</label>
                <div className="input-group-custom">
                  <input type="email" name="email" required className="form-control" placeholder="you@example.com" />{' '}
<i className="fa-regular fa-envelope"></i>
                </div>
              </div>
              <div className="mb-4">
                <label className="mb-2 small d-block">{t('كلمة المرور')}</label>
                <PasswordField name="password" autoComplete="new-password" />
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 mb-4">
                {t('إنشاء حساب')} <i className="fa-solid fa-arrow-left me-2"></i>
              </button>
            </form>
            <p className="text-center text-secondary small">{t('لديك حساب بالفعل؟')} <LocaleLink href="/sign-in" className="primary-text text-decoration-none fw-bold">{t('سجّل دخولك')}</LocaleLink></p>
            <p className="text-center text-secondary mt-4" style={{fontSize: "10px", lineHeight: "1.6"}}>
              {t('بإنشاء حساب، فإنك توافق على')} <LocaleLink href="/terms" className="primary-text text-decoration-none">{t('شروط الخدمة')}</LocaleLink> و <LocaleLink href="/privacy" className="primary-text text-decoration-none">{t('سياسة الخصوصية')}</LocaleLink>
            </p>
</AuthLayout>

    </Page>
  );
}
