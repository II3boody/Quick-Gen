import LocaleLink from '../components/LocaleLink';
import { useI18n } from '../context/LocaleContext';
import Page from '../components/Page';
import Navbar from '../components/Navbar';
import BrandSlider from '../components/BrandSlider';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import HomePaths from '../components/HomePaths';

export default function Home() {
  const { t } = useI18n();
  return (
    <Page title="الرئيسية" footerDashboard>
<Navbar />
  <section id="home" className="position-relative overflow-hidden">
    <div className="bg-spot spot-violet"></div>
    <div className="bg-spot spot-cyan"></div>
    <div className="bg-spot spot-cyan sec"></div>
    <div className="container d-flex flex-column justify-content-center align-items-center text-center position-relative">
      <div>
        <h1 className="hero-title fw-bold-ex">
          <span className="text-white my-2">{t('تعلم')}</span>{' '}
<span className="primary-text my-2">{t('الذكاء الاصطناعي')}</span>{' '}
<span className="d-block text-white my-2">{t('وضاعف انتاجيتك')}</span>
        </h1>
        <p className="hero-subtitle">
          {t('تعلم استخدام AI في التصميم، البرمجة، والعمل الحر . وخلّي شغلك أسرع بمرات، بشرح عملي بدون تعقيد، مسارات واضحة')}
        </p>
      </div>
      <div className="cta d-flex gap-3 text-white">
        <LocaleLink href="/sign-up" className="btn start">{t('ابدأ الآن مجانًا')}</LocaleLink>{' '}
<LocaleLink href="/paths" className="btn edu">{t('استكشف المسارات ←')}</LocaleLink>
      </div>
      <div className="row g-4 align-items-center justify-content-between text-center">
        <div className="col-6 col-md-3">
          <div className="stat-item">
            <h2 className="stat-number fs-1">+5000</h2>
            <p className="stat-label">{t('متعلم نشط')}</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-item">
            <h2 className="stat-number fs-1">48</h2>
            <p className="stat-label">{t('كورس عملي')}</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-item">
            <h2 className="stat-number fs-1">5</h2>
            <p className="stat-label">{t('مسارات احترافية')}</p>
          </div>
        </div>
        <div className="col-6 col-md-3">
          <div className="stat-item">
            <h2 className="stat-number fs-1">100%</h2>
            <p className="stat-label">{t('شرح عملي')}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
  <section id="advert" className="py-5 mb-5">
    <BrandSlider />
  </section>
  <section id="howTo" className="py-5">
    <div className="hero-section text-center my-5">
      <h1 className="hero-title">
        <span className="text-white">{t('تعلم')}</span>{' '}
<span className="primary-text">{t('بالطريقة الصحيحة')}</span>
      </h1>
      <p className="hero-subtitle">
        {t('نحن لا نُدرّس النظريات فقط. نحول الطلاب إلى محترفين عاملين في مجال الذكاء الاصطناعي.')}
      </p>
    </div>
    <div className="container">
      <Features />
    </div>
  </section>
  <HomePaths />
  <div className="divder mt-5">
    <span></span>
  </div>
  <section id="testimonials" className="py-5 my-5">
    <div className="hero-section text-center my-5">
      <h1 className="hero-title">
        <span className="text-white">{t('قصص')}</span>{' '}
<span className="primary-text">{t('نجاح الطلاب')}</span>
      </h1>
      <p className="hero-subtitle">
        {t('مسارات متخصصة لكل مجال — اختار اللي يناسبك وابدأ')}
      </p>
    </div>
    <div className="container">
      <Testimonials />
  </div></section>
  <div className="col-md"></div>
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
