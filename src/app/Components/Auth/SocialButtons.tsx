'use client';

import { BASE_URL } from '@/lib/api';
import { useLocale } from '@/context/Locale/LocaleProvider';

export default function SocialButtons() {
  const { locale, t } = useLocale();
  return (
    <div className="social-login d-flex flex-column gap-3 mb-4">
      <a href={`${BASE_URL}/api/auth/google?locale=${locale}`} className="btn btn-social bg-white text-dark py-2">
        <img src="https://www.google.com/favicon.ico" width="18" className="ms-2" alt="" /> {t('تابع باستخدام Google')}
      </a>
      <a href={`${BASE_URL}/api/auth/github?locale=${locale}`} className="btn btn-social btn-github py-2">
        <i className="fa-brands fa-github ms-2"></i> {t('تابع باستخدام GitHub')}
      </a>
    </div>
  );
}
