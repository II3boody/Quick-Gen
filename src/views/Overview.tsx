import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import Page from '../components/Page';
import Sidebar from '../components/Sidebar';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../context/LocaleContext';

export default function Overview() {
  const notify = useToast();
  const { locale, t } = useLocale();
  const [stats, setStats] = useState<Record<string, number>>();
  useEffect(() => { api<Record<string, number>>('/api/admin/stats').then(setStats).catch((e) => notify(e.message, 'error')); }, [notify]);
  return (
    <Page title="QuickGen">
<Sidebar />
    <div className="sidebar-line"></div>
    <main className="main-content main-content-overview">
        <div className="header">
            <div className="title">{t('نظرة عامة')}</div>
            <div className="date">{new Date().toLocaleDateString(locale === 'ar' ? 'ar-EG' : 'en-US', { dateStyle: 'full' })}</div>
        </div>
        <div className="dashboard-grid">
            <div className="card">
                <div className="icon-box"><i className="fa-solid fa-user-hair"></i></div>
                <div className="card-info">
                    <span className="label">{t('إجمالي المستخدمين')}</span>{' '}
<span className="value">{stats?.users ?? "…"}</span>
                </div>
            </div>
            <div className="card">
                <div className="icon-box"><i className="fa-regular fa-book-open"></i></div>
                <div className="card-info">
                    <span className="label">{t('المسارات النشطة')}</span>{' '}
<span className="value">{stats?.paths ?? "…"}</span>
                </div>
            </div>
            <div className="card">
                <div className="icon-box"></div>
                <div className="card-info">
                    <span className="label">{t('الكورسات')}</span>{' '}
<span className="value">{stats?.courses ?? "…"}</span>
                </div>
            </div>
            <div className="card">
                <div className="icon-box"></div>
                <div className="card-info">
                    <span className="label">{t('الشهادات الصادرة')}</span>{' '}
<span className="value">{stats?.certificates ?? "…"}</span>
                </div>
            </div>
        </div>
    </main>
    </Page>
  );
}
