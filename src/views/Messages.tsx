import { useCallback, useEffect, useState } from 'react';
import Page from '../components/Page';
import Sidebar from '../components/Sidebar';
import { api } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { useLocale, useI18n } from '../context/LocaleContext';

interface Message { id: number; name: string; email: string; subject: string; body: string; createdAt: string; isRead?: number; locale: 'ar' | 'en' }

export default function Messages() {
  const notify = useToast();
  const { locale } = useLocale();
  const { t } = useI18n();
  const [rows, setRows] = useState<Message[]>([]);
  const load = useCallback(() => api<Message[]>('/api/admin/messages').then((rows) => {
    setRows(rows);
    rows.filter((m) => !m.isRead).forEach((m) => { void api(`/api/admin/messages/${m.id}/read`, 'PATCH').catch(() => {}); });
  }).catch((e) => notify(e.message, 'error')), [notify]);
  useEffect(() => { load(); }, [load]);

  return (
    <Page title="QuickGen">
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <h4>{t('رسائل التواصل')}</h4>
          {!rows.length && <p>{t('لا توجد رسائل.')}</p>}
          {rows.map((m) => (
            <div key={m.id} className="custom-card p-3 mb-3 text-light">
              <h5>{m.subject} {!m.isRead && <span className="badge bg-primary">{t('جديدة')}</span>}</h5>
              <small>{m.name} · {m.email} · {new Date(m.createdAt).toLocaleString(locale === 'ar' ? 'ar-EG' : 'en-US')} · {t(m.locale === 'en' ? 'English' : 'العربية')}</small>
              <p className="my-2">{m.body}</p>
              <button className="btn btn-sm btn-delete" onClick={() => notify(t('حذف الرسالة؟'), 'warning', {
                label: t('حذف'),
                onClick: () => { void api(`/api/admin/messages/${m.id}`, 'DELETE').then(load).catch((e) => notify(e.message, 'error')); },
              })}>{t('حذف')}</button>
            </div>
          ))}
        </main>
      </div>
    </Page>
  );
}
