import { useRouter } from 'next/navigation';
import Page from '../components/Page';
import LocaleLink from '../components/LocaleLink';
import type { FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { localizePath, useLocale } from '../context/LocaleContext';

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
<section id="auth-section" className="d-flex align-items-center position-relative overflow-hidden">
    <div className="bg-spot spot-violet"></div>
    <div className="bg-spot spot-cyan"></div>
    <div className="container position-relative z-3">
      <div className="row g-5 align-items-center justify-content-between">
        <div className="col-lg-6 text-white text-start">
          <div className="brand-logo mb-4">
            <img src="/assets/imgs/div.logo-icon.svg" alt="Logo" className="logo-icon" />
            <span className="logo-text fs-3">Quick Gen</span>
          </div>
          <h1 className="fw-bold-ex mb-3">
            {t('حوّل مستقبلك مع')} <br />
            <span className="primary-text">{t('مهارات الذكاء الاصطناعي')}</span>
          </h1>
          <p className="text-secondary mb-5 fs-5">{t('انضم إلى +35,000 طالب يتعلمون الذكاء الاصطناعي، يبنون المشاريع، ويكسبون المال.')}</p>
          <ul className="list-unstyled d-flex flex-column gap-3">
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle text-primary" style={{fontSize: "8px"}}></i>{' '}
<span>{t('الوصول لجميع الدورات والمشاريع')}</span>
            </li>
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle text-primary" style={{fontSize: "8px"}}></i>{' '}
<span>{t('صندوق تجارب تفاعلي للذكاء الاصطناعي')}</span>
            </li>
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle text-primary" style={{fontSize: "8px"}}></i>{' '}
<span>{t('فرص عمل حر حقيقية')}</span>
            </li>
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle text-primary" style={{fontSize: "8px"}}></i>{' '}
<span>{t('شهادة معتمدة عند الإنجاز')}</span>
            </li>
          </ul>
        </div>
        <div className="col-lg-5">
          <div className="auth-card p-4 p-md-5">
            <h2 className="text-white fw-bold mb-2">{t('ابدأ الآن')}</h2>
            <p className="text-secondary mb-4">{t('أنشئ حسابك لتبدأ رحلة التعلم')}</p>
            <div className="social-login d-flex flex-column gap-3 mb-4">
              <a href="#" className="btn btn-social bg-white text-dark py-2">
                <img src="https://www.google.com/favicon.ico" width="18" className="ms-2" /> {t('تابع باستخدام Google')}
              </a>{' '}
<a href="#" className="btn btn-social btn-github py-2">
                <i className="fa-brands fa-github ms-2"></i> {t('تابع باستخدام GitHub')}
              </a>
            </div>
            <div className="divider-text mb-4 text-secondary">{t('أو تابع بالبريد الإلكتروني')}</div>
            <form onSubmit={submit}>
              <div className="mb-3">
                <label className={`text-white mb-2 small d-block ${locale === 'ar' ? 'text-end' : 'text-start'}`}>{t('الاسم الكامل')}</label>
                <div className="input-group-custom">
                  <input type="text" name="name" required className={`form-control ${locale === 'ar' ? 'text-end' : 'text-start'}`} placeholder={t('احمد محمد علي')} />{' '}
<i className="fa-regular fa-user"></i>
                </div>
              </div>
              <div className="mb-3">
                <label className={`text-white mb-2 small d-block ${locale === 'ar' ? 'text-end' : 'text-start'}`}>{t('البريد الإلكتروني')}</label>
                <div className="input-group-custom">
                  <input type="email" name="email" required className="form-control text-end" placeholder="you@example.com" />{' '}
<i className="fa-regular fa-envelope"></i>
                </div>
              </div>
              <div className="mb-4">
                <label className={`text-white mb-2 small d-block ${locale === 'ar' ? 'text-end' : 'text-start'}`}>{t('كلمة المرور')}</label>
                <div className="input-group-custom">
                  <input type="password" name="password" required className="form-control text-end" placeholder="••••••••" />{' '}
<i className="fa-solid fa-lock"></i>
                </div>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 mb-4">
                {t('إنشاء حساب')} <i className="fa-solid fa-arrow-left me-2"></i>
              </button>
            </form>
            <p className="text-center text-secondary small">{t('لديك حساب بالفعل؟')} <LocaleLink href="/sign-in" className="primary-text text-decoration-none fw-bold">{t('سجّل دخولك')}</LocaleLink></p>
            <p className="text-center text-secondary mt-4" style={{fontSize: "10px", lineHeight: "1.6"}}>
              {t('بإنشاء حساب، فإنك توافق على')} <a href="#" className="primary-text text-decoration-none">{t('شروط الخدمة')}</a> و <a href="#" className="primary-text text-decoration-none">{t('سياسة الخصوصية')}</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
    </Page>
  );
}
