'use client';

import { homeFor } from '@/lib/redirect';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import useAuth from '@/context/Auth/useAuth';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function Footer() {
  const { user } = useAuth();
  const { t } = useI18n();
  const account: [string, string] = user ? [homeFor(user), 'لوحة التحكم'] : ['/sign-in', 'تسجيل الدخول'];
  const columns: [string, [string, string][]][] = [
    ['التعلم', [['/paths', 'المسار التعليمي'], ['/courses', 'جميع الكورسات'], ['/prompt', 'توليد البرومبت']]],
    ['الدعم', [['/contact', 'تواصل معنا'], ['/verify', 'التحقق من الشهادات'], account]],
    ['قانوني', [['/privacy', 'سياسة الخصوصية'], ['/terms', 'شروط الاستخدام'], ['/refund', 'سياسة الاسترداد'], ['/about', 'معلومات عنا']]],
  ];
  return (
    <footer className="footer-wrap">
      <div className="wrap footer-top">
        <div>
          <LocaleLink href="/" className="brand-logo" dir="ltr">
            <img src="/assets/imgs/div.logo-icon.svg" alt="" className="logo-icon" /> Quick Gen
          </LocaleLink>
          <p>{t('منصة تعليمية متخصصة في تعليم الذكاء الاصطناعي بشكل عملي لكل المستويات')}</p>
        </div>
        {columns.map(([title, links]) => (
          <nav key={title} aria-label={t(title)}>
            <h5>{t(title)}</h5>
            {links.map(([href, label]) => <LocaleLink key={href} href={href}>{t(label)}</LocaleLink>)}
          </nav>
        ))}
      </div>
      <div className="wrap footer-bottom">
        <span>© {new Date().getFullYear()} Quick Gen — {t('جميع الحقوق محفوظة')}</span>
        <span>{t('تصميم وتطوير بواسطة')} <a href="https://github.com/II3boody/QuickGen">Quick Gen</a></span>
      </div>
    </footer>
  );
}
