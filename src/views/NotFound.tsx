import LocaleLink from '../components/LocaleLink';
import Page from '../components/Page';
import { useI18n } from '../context/LocaleContext';

export default function NotFound() {
  const { t } = useI18n();
  return (
    <Page title="الصفحة غير موجودة">
      <main className="container text-center py-5">
        <h1>{t('الصفحة غير موجودة')}</h1>
        <LocaleLink href="/">{t('ارجع للرئيسية')}</LocaleLink>
      </main>
    </Page>
  );
}
