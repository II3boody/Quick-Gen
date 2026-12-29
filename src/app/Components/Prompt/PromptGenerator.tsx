'use client';

import Page from '@/app/Components/Shared/Page';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function PromptGenerator() {
  const { t } = useI18n();
  return (
    <Page title="QuickGen">
    <main className="content-container">
        <div className="status-card">
            <div className="icon-wrapper">
                <i className="fas fa-tools"></i>
            </div>
            <h1 className="main-title">{t('تحت التطوير')}</h1>
            <p className="sub-title">{t('هذه الميزة قيد التطوير حالياً وستكون متاحة قريباً')}</p>
        </div>
    </main>
    </Page>
  );
}
