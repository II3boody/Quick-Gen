'use client';

import LocaleLink from '@/app/Components/Shared/LocaleLink';
import Page from '@/app/Components/Shared/Page';
import { useI18n } from '@/context/Locale/LocaleProvider';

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
