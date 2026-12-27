import LocaleLink from './LocaleLink';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/LocaleContext';

export default function Footer({ dashboard }: { dashboard?: boolean }) {
  const { user } = useAuth();
  const { t } = useI18n();
  return (
<footer className="footer-wrap">
    <div className="footer-top">
      <div className="footer-col brand-col">
        <div className="brand-logo">
          <div className="logo-icon">
            <img src="/assets/imgs/div.logo-icon.svg" alt="Logo" className="logo-icon" />
          </div>
          <span>Quick Gen</span>
        </div>
        <p className="brand-desc">{t('منصة تعليمية متخصصة في تعليم الذكاء الاصطناعي بشكل عملي لكل المستويات')}</p>
        <div className="social-icons">
          <div className="social-btn">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"></path>
            </svg>
          </div>
          <div className="social-btn">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </div>
          <div className="social-btn">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z"></path>
              <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#12111a"></polygon>
            </svg>
          </div>
          <div className="social-btn">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.03.054a19.9 19.9 0 005.993 3.03.077.077 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z" fill="#aaa"></path>
            </svg>
          </div>
        </div>
      </div>
      <div className="footer-col">
        <h4>{t('التعلم')}</h4>
        <ul>
          <li><LocaleLink href="/paths">{t('المسار التعليمي')}</LocaleLink></li>
          <li><LocaleLink href="/courses">{t('جميع الكورسات')}</LocaleLink></li>
          <li><LocaleLink href="/prompt">{t('توليد البرومبت')}</LocaleLink></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>{t('الدعم')}</h4>
        <ul>
          <li><LocaleLink href="/contact">{t('مركز المساعدة')}</LocaleLink></li>
          <li><LocaleLink href="/verify">{t('التحقق من الشهادات')}</LocaleLink></li>
          <li><LocaleLink href="/contact">{t('تواصل معنا')}</LocaleLink></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>{t('قانوني')}</h4>
        <ul>
          <li><LocaleLink href="/privacy">{t('سياسة الخصوصية')}</LocaleLink></li>
          {dashboard && user?.role === 'admin' && <li><LocaleLink href="/admin/courses">{t('داش بورد')}</LocaleLink></li>}
          <li><LocaleLink href="/terms">{t('شروط الاستخدام')}</LocaleLink></li>
          <li><LocaleLink href="/refund">{t('سياسة الاسترداد')}</LocaleLink></li>
          <li><LocaleLink href="/about">{t('معلومات عنا')}</LocaleLink></li>
        </ul>
      </div>
    </div>
    <div className="footer-bottom">
      <span>{t('تصميم وتطوير بواسطة')} <a href="https://github.com/II3boody/QuickGen">Quick Gen</a></span>{' '}
<span>© 2025 Quick Gen — {t('جميع الحقوق محفوظة')}</span>
    </div>
  </footer>
  );
}
