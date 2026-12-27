import { api } from '../lib/api';
import Page from '../components/Page';
import Navbar from '../components/Navbar';
import { useToast } from '../context/ToastContext';
import { useLocale, useI18n } from '../context/LocaleContext';

export default function Contact() {
  const notify = useToast();
  const { locale } = useLocale();
  const { t } = useI18n();
  return (
    <Page title="تواصل معانا">
<Navbar />
    <section id="contact" className="py-5">
        <div className="container d-flex justify-content-center align-items-center flex-column gap-5">
            <div className="hero-section text-center">
                <h1 className="hero-title">
                    <span className="text-white">{t('تواصل')}</span>{' '}
<span className="primary-text">{t('معنا')}</span>
                </h1>
                <p className="hero-subtitle">
                    {t('كورسات شاملة مصممة لنقلك من مبتدئ إلى محترف في الذكاء الاصطناعي')}
                </p>
            </div>
            <div className={`holder d-flex ${locale === 'ar' ? 'flex-row-reverse' : 'flex-row'} gap-5 my-5`}>
                <div className="contact-form p-4 gap-3">
                    <div className="form-row">
                        <div className="form-group">
                            <label>{t('الاسم')}</label>{' '}
<input type="text" placeholder={t('أدخل اسمك')} name="name" />
                        </div>
                        <div className="form-group">
                            <label>{t('البريد الإلكتروني')}</label>{' '}
<input type="email" placeholder={t('أدخل بريدك الإلكتروني')} name="email" />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>{t('الموضوع')}</label>{' '}
<input type="text" placeholder={t('موضوع الرسالة')} name="subject" />
                    </div>
                    <div className="form-group">
                        <label>{t('الرسالة')}</label>
                        <textarea rows={5} name="body" placeholder={t('اكتب رسالتك هنا...')}></textarea>
                    </div>
                    <button className="btn start" onClick={async (e) => {
  const fields = document.querySelectorAll<HTMLInputElement>('[name]:is(input, textarea)');
  try {
    await api('/api/contact', 'POST', Object.fromEntries(Array.from(fields, (f) => [f.name, f.value])));
    fields.forEach((f) => (f.value = ''));
    notify(t('تم إرسال رسالتك'), 'success');
  } catch (err) { notify((err as Error).message, 'error'); }
  e.preventDefault();
}} type="button">
                        {t('إرسال الرسالة')} <i className="fas fa-paper-plane"></i>
                    </button>
                </div>
                <div className="contact-info">
                    <div className="info-card">
                        <div className="info-text">
                            <h3>{t('البريد الإلكتروني')}</h3>
                            <p>info@ailearning.com</p>
                        </div>
                        <div className="info-icon"> <i className="fa-regular fa-envelope"></i></div>
                    </div>
                    <div className="info-card">
                        <div className="info-text">
                            <h3>{t('الهاتف')}</h3>
                            <p dir="ltr">+966 50 123 4567</p>
                        </div>
                        <div className="info-icon"><i className="fa-regular fa-phone"></i></div>
                    </div>
                    <div className="info-card">
                        <div className="info-text">
                            <h3>{t('ساعات العمل')}</h3>
                            <p>{t('السبت - الخميس: 9ص - 6م')}</p>
                        </div>
                        <div className="info-icon"><i className="fa-regular fa-clock"></i></div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    </Page>
  );
}
