import { useRouter } from 'next/navigation';
import Page from '../components/Page';
import LocaleLink from '../components/LocaleLink';
import { localizePath, useLocale } from '../context/LocaleContext';
import { useEffect, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import SocialButtons from '../components/SocialButtons';

export default function SignIn() {
  const router = useRouter();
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
    history.replaceState(null, '', location.pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const error = await signIn(data.email, data.password);
    if (error) return notify(error, 'error');
    router.push(localizePath('/', locale));
  };
  return (
    <Page title="تسجيل الدخول">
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
          <h1 className="fw-bold-ex mb-3 ">
            {t('حوّل مستقبلك مع')} <br />
            <span className="primary-text">{t('مهارات الذكاء الاصطناعي')}</span>
          </h1>
          <p className="text-secondary mb-5 fs-5">{t('انضم إلى +35,000 طالب يتعلمون الذكاء الاصطناعي، يبنون المشاريع، ويكسبون المال.')}</p>
          <ul className="list-unstyled d-flex flex-column gap-3">
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle-check text-primary"></i>{' '}
<span>{t('الوصول لجميع الدورات والمشاريع')}</span>
            </li>
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle-check text-primary"></i>{' '}
<span>{t('صندوق تجارب تفاعلي للذكاء الاصطناعي')}</span>
            </li>
            <li className="d-flex align-items-center gap-3">
              <i className="fa-solid fa-circle-check text-primary"></i>{' '}
<span>{t('فرص عمل حر حقيقية')}</span>
            </li>
          </ul>
        </div>
        <div className="col-lg-5">
          <div className="auth-card p-4 p-md-5">
            <h2 className="text-white fw-bold mb-2">{t('مرحباً بعودتك')}</h2>
            <p className="text-secondary mb-4">{t('واصل رحلتك في تعلم الذكاء الاصطناعي')}</p>
            <SocialButtons />
            <div className="divider-text mb-4 text-secondary">{t('أو تابع بالبريد الإلكتروني')}</div>
            <form onSubmit={submit}>
              <div className="mb-3">
                <label className="text-white mb-2 small">{t('البريد الإلكتروني')}</label>
                <div className="input-group-custom">
                  <input type="email" name="email" required className="form-control" placeholder="you@example.com" />{' '}
<i className="fa-regular fa-envelope"></i>
                </div>
              </div>
              <div className="mb-3">
                <label className="text-white mb-2 small">{t('كلمة المرور')}</label>
                <div className="input-group-custom">
                  <input type="password" name="password" required className="form-control" placeholder="••••••••" />{' '}
<i className="fa-solid fa-lock"></i>
                </div>
              </div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" id="remember" />{' '}
<label className="form-check-label text-secondary small" htmlFor="remember">{t('تذكرني')}</label>
                </div>
                <LocaleLink href="/forgot-password" className="primary-text text-decoration-none small">{t('نسيت كلمة المرور؟')}</LocaleLink>
              </div>
              <button type="submit" className="btn btn-primary w-100 py-3 mb-4">
                {t('تسجيل الدخول')} <i className="fa-solid fa-arrow-left me-2"></i>
              </button>
            </form>
            <p className="text-center text-secondary small">{t('ليس لديك حساب؟')} <LocaleLink href="/sign-up" className="primary-text text-decoration-none">{t('سجّل الآن')}</LocaleLink></p>
          </div>
        </div>
      </div>
    </div>
  </section>
    </Page>
  );
}
