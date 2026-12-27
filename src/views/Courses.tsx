import Page from '../components/Page';
import Navbar from '../components/Navbar';
import CourseList from '../components/CourseList';
import { useI18n } from '../context/LocaleContext';

export default function Courses() {
  const { t } = useI18n();
  return (
    <Page title="الكورسات">
<Navbar />
    <section id="cards" className="py-5">
        <div className="container">
            <div className="container d-flex align-items-center justify-content-center text-center my-5">
                <div className="hero-section">
                    <h1 className="hero-title">
                        <span className="text-white">{t('كورسات')}</span>{' '}
<span className="text-blue">{t('الذكاء الاصطناعي')}</span>
                    </h1>
                    <p className="hero-subtitle">
                        {t('كورسات شاملة مصممة لنقلك من مبتدئ إلى محترف في الذكاء الاصطناعي')}
                    </p>
                </div>
            </div>
            <div className="btns-holder mb-5 d-flex gap-3 flex-wrap">
                <button className="btn nav-btn active">{t('جميع الدورات')}</button>{' '}
<button className="btn nav-btn">{t('دوراتي')}</button>{' '}
<button className="btn nav-btn">{t('مبتدئ')}</button>{' '}
<button className="btn nav-btn">{t('متوسط')}</button>{' '}
<button className="btn nav-btn">{t('متقدم')}</button>
            </div>
            <CourseList />
    </div></section>
    </Page>
  );
}
