'use client';

import PageHead from '@/app/Components/Shared/PageHead';
import CtaBand from '@/app/Components/Shared/CtaBand';
import useAuth from '@/context/Auth/useAuth';
import { homeFor } from '@/lib/redirect';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useI18n } from '@/context/Locale/LocaleProvider';
import Page from '@/app/Components/Shared/Page';
import BrandSlider from '@/app/Components/Home/BrandSlider';
import Features from '@/app/Components/Home/Features';
import Testimonials from '@/app/Components/Home/Testimonials';
import HomePaths from '@/app/Components/Home/HomePaths';

export default function Home() {
  const { t } = useI18n();
  const { user } = useAuth();
  return (
    <Page title="الرئيسية">
      <section id="home">
        <div className="wrap hero-body">
        <h1>{t('تعلم')} <span className="primary-text">{t('الذكاء الاصطناعي')}</span><br />{t('وضاعف انتاجيتك')}</h1>
        <p>{t('تعلم استخدام AI في التصميم، البرمجة، والعمل الحر . وخلّي شغلك أسرع بمرات، بشرح عملي بدون تعقيد، مسارات واضحة')}</p>
        <div className="actions">
          <LocaleLink href={user ? homeFor(user) : '/sign-up'} className="btn start">{user ? t('لوحة التحكم') : t('ابدأ الآن مجانًا')}</LocaleLink>
          <LocaleLink href="/paths" className="btn">{t('استكشف المسارات ←')}</LocaleLink>
        </div>
        <dl className="stats">
          {[['+5000', 'متعلم نشط'], ['48', 'كورس عملي'], ['5', 'مسارات احترافية'], ['100%', 'شرح عملي']].map(([n, label]) => (
            <div key={label}><dt className="stat-number">{n}</dt><dd>{t(label)}</dd></div>
          ))}
        </dl>
        </div>
        <div id="advert"><BrandSlider /></div>
      </section>
      <section className="wrap block">
        <PageHead title="تعلم" accent="بالطريقة الصحيحة" text="نحن لا نُدرّس النظريات فقط. نحول الطلاب إلى محترفين عاملين في مجال الذكاء الاصطناعي." />
        <Features />
      </section>
      <HomePaths />
      <section className="wrap block">
        <PageHead title="قصص" accent="نجاح الطلاب" />
        <Testimonials />
      </section>
      <CtaBand />
    </Page>
  );
}
