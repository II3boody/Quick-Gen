import Page from '../components/Page';
import { useI18n } from '../context/LocaleContext';
import Navbar from '../components/Navbar';
import AllPaths from '../components/AllPaths';
import LocaleLink from '../components/LocaleLink';

export default function Paths() {
  const { t } = useI18n();
  return (
    <Page title="مسارات">
<Navbar />
  <section id="cards" className="py-5">
    <div className="container">
      <div className="hero-section text-center my-5">
        <h1 className="hero-title">
          <span className="text-white">{t('تعلم')}</span>{' '}
<span className="primary-text">{t('بالطريقة الصحيحة')}</span>
        </h1>
        <p className="hero-subtitle">
          {t('نحن لا نُدرّس النظريات فقط. نحول الطلاب إلى محترفين عاملين في مجال الذكاء الاصطناعي.')}
        </p>
      </div>
      <AllPaths />
    </div>
  </section>
  <div className="cta-section py-5">
    <div className="container">
      <h2 className="title">
        {t('ابدأ رحلتك مع')} <span className="highlight">AI</span> {t('الآن')}
      </h2>
      <p className="sub-title">
        {t('اكثر من 5000 شخص بدأوا بالفعل — إيه اللي بيوقفك؟')}
      </p>
      <LocaleLink href="/sign-up" className="btn-primary"> {t('ابدأ من الصفر مجاناً')} </LocaleLink>
    </div>
  </div>
    </Page>
  );
}
