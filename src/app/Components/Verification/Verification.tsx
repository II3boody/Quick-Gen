'use client';

import { api } from '@/lib/api';
import { useState } from 'react';
import Page from '@/app/Components/Shared/Page';
import { useToast } from '@/context/Toast/ToastProvider';
import { useLocale, useI18n } from '@/context/Locale/LocaleProvider';

export default function Verification() {
  const notify = useToast();
  const { locale, t } = useLocale();
  const [certId, setCertId] = useState('');
  const [cert, setCert] = useState<{ code: string; student: string; course: string; issuedAt: string } | null>(null);
  const viewCard = async () => {
    if (!certId.trim()) return notify(t('يرجى إدخال رقم الشهادة'), 'warning');
    try { setCert(await api(`/api/certificates/${encodeURIComponent(certId.trim())}`)); }
    catch (e) { notify((e as Error).message, 'error'); }
  };
  const showSearch = () => setCert(null);
  return (
    <Page title="QuickGen">
      <section className="wrap block">
        {!cert ? (
          <form className="card-container" onSubmit={(e) => { e.preventDefault(); viewCard(); }}>
            <div className="outer-circle"><div className="check-mark" /></div>
            <h1>{t('ادخل رقم الشهادة')}</h1>
            <p className="text-secondary">{t('كل شهادة ليها رقم ID فريد — تقدر تلاقيه في أسفل الشهادة')}</p>
            <input aria-label={t('رقم الشهادة')} value={certId} onChange={(e) => setCertId(e.target.value)} dir="ltr" placeholder="CERT-2026-001234" />
            <button type="submit" className="btn start">{t('تحقق')}</button>
          </form>
        ) : (
          <div className="card-container">
            <div className="outer-circle success-icon"><div className="check-mark" /></div>
            <h1>{t('شهادة صالحة')}</h1>
            <dl className="facts">
              {[['الاسم', cert.student], ['الكورس', cert.course], ['رقم الشهادة', cert.code], ['تاريخ الإصدار', new Date(cert.issuedAt).toLocaleDateString(locale)]].map(([label, value]) => (
                <div key={label}><dt>{t(label)}</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <button type="button" onClick={showSearch} className="btn">{t('تحقق من شهادة أخرى')}</button>
          </div>
        )}
      </section>
    </Page>
  );
}
