import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Page from '../components/Page';
import LocaleLink from '../components/LocaleLink';
import { localizePath, useLocale } from '../context/LocaleContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';

export default function ForgotPassword() {
  const router = useRouter();
  const { locale, t } = useLocale();
  const notify = useToast();
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!cooldown) return;
    const timer = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [cooldown > 0]);

  const requestCode = async (targetEmail: string) => {
    setBusy(true);
    try {
      const { message } = await api<{ message: string }>('/api/auth/forgot-password', 'POST', { email: targetEmail });
      notify(message, 'success');
      setStep('code');
      setCooldown(60);
    } catch (e) {
      notify((e as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  const submitEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setEmail(data.email.trim());
    requestCode(data.email.trim());
  };

  const submitReset = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (data.password !== data.confirm) return notify(t('كلمتا المرور غير متطابقتين.'), 'error');
    setBusy(true);
    try {
      const { message } = await api<{ message: string }>('/api/auth/reset-password', 'POST', {
        email, code: data.code.trim(), password: data.password,
      });
      notify(message, 'success');
      router.push(localizePath('/sign-in', locale));
    } catch (err) {
      notify((err as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Page title="إعادة تعيين كلمة المرور">
      <section id="auth-section" className="d-flex align-items-center position-relative overflow-hidden">
        <div className="bg-spot spot-violet"></div>
        <div className="bg-spot spot-cyan"></div>
        <div className="container position-relative z-3">
          <div className="row justify-content-center">
            <div className="col-md-8 col-lg-5">
              <div className="auth-card p-4 p-md-5 mx-auto">
                <h2 className="text-white fw-bold mb-2">{t('نسيت كلمة المرور؟')}</h2>
                <p className="text-secondary mb-4">
                  {step === 'email'
                    ? t('اكتب بريدك الإلكتروني وهنبعتلك كود من 6 أرقام لإعادة تعيين كلمة المرور.')
                    : t('اكتب الكود اللي وصلك على بريدك وكلمة المرور الجديدة. الكود صالح لمدة 10 دقائق.')}
                </p>
                {step === 'email' ? (
                  <form onSubmit={submitEmail}>
                    <div className="mb-4">
                      <label className="text-white mb-2 small d-block">{t('البريد الإلكتروني')}</label>
                      <div className="input-group-custom">
                        <input type="email" name="email" required className="form-control" placeholder="you@example.com" />
                        <i className="fa-regular fa-envelope"></i>
                      </div>
                    </div>
                    <button type="submit" disabled={busy} className="btn btn-primary w-100 py-3 mb-4">
                      {busy ? t('جارٍ الإرسال...') : t('ابعت الكود')}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={submitReset}>
                    <div className="mb-3">
                      <label className="text-white mb-2 small d-block">{t('كود التحقق')}</label>
                      <div className="input-group-custom">
                        <input type="text" name="code" required inputMode="numeric" autoComplete="one-time-code"
                          pattern="[0-9]{6}" maxLength={6} className="form-control text-center" placeholder="123456" dir="ltr" />
                        <i className="fa-solid fa-key"></i>
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="text-white mb-2 small d-block">{t('كلمة المرور الجديدة')}</label>
                      <div className="input-group-custom">
                        <input type="password" name="password" required minLength={8} className="form-control" placeholder="••••••••" />
                        <i className="fa-solid fa-lock"></i>
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="text-white mb-2 small d-block">{t('تأكيد كلمة المرور')}</label>
                      <div className="input-group-custom">
                        <input type="password" name="confirm" required minLength={8} className="form-control" placeholder="••••••••" />
                        <i className="fa-solid fa-lock"></i>
                      </div>
                    </div>
                    <button type="submit" disabled={busy} className="btn btn-primary w-100 py-3 mb-3">
                      {busy ? t('جارٍ الحفظ...') : t('تغيير كلمة المرور')}
                    </button>
                    <button type="button" disabled={busy || cooldown > 0} onClick={() => requestCode(email)}
                      className="btn btn-link w-100 text-secondary text-decoration-none small mb-2">
                      {cooldown > 0 ? `${t('إعادة إرسال الكود بعد')} ${cooldown}` : t('إعادة إرسال الكود')}
                    </button>
                  </form>
                )}
                <p className="text-center text-secondary small mb-0">
                  {t('افتكرت كلمة المرور؟')}{' '}
                  <LocaleLink href="/sign-in" className="primary-text text-decoration-none">{t('سجّل دخولك')}</LocaleLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}
