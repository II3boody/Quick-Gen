'use client';

import PageHead from '@/app/Components/Shared/PageHead';
import CtaBand from '@/app/Components/Shared/CtaBand';
import Page from '@/app/Components/Shared/Page';
import { useI18n } from '@/context/Locale/LocaleProvider';
import AllPaths from '@/app/Components/Paths/AllPaths';
import LocaleLink from '@/app/Components/Shared/LocaleLink';

export default function Paths() {
  const { t } = useI18n();
  return (
    <Page title="مسارات">
      <section className="wrap block">
        <PageHead title="تعلم" accent="بالطريقة الصحيحة" text="نحن لا نُدرّس النظريات فقط. نحول الطلاب إلى محترفين عاملين في مجال الذكاء الاصطناعي." />
        <AllPaths />
      </section>
      <CtaBand />
    </Page>
  );
}
