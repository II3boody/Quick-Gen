import { api } from '../lib/api';
import { useState } from 'react';
import Page from '../components/Page';
import Navbar from '../components/Navbar';
import { useToast } from '../context/ToastContext';
import { useLocale, useI18n } from '../context/LocaleContext';

export default function Verification() {
  const notify = useToast();
  const { locale, t } = useLocale();
  const [certId, setCertId] = useState('');
  const [cert, setCert] = useState<{ code: string; student: string; course: string; issuedAt: string } | null>(null);
  const shown = cert !== null;
  const viewCard = async () => {
    if (!certId.trim()) return notify(t('يرجى إدخال رقم الشهادة'), 'warning');
    try { setCert(await api(`/api/certificates/${encodeURIComponent(certId.trim())}`)); }
    catch (e) { notify((e as Error).message, 'error'); }
  };
  const showSearch = () => setCert(null);
  return (
    <Page title="QuickGen">
<Navbar />
        {!shown && (
<div className="card-container" id="search-card">
            <div className="outer-circle verify-icon">
                <div className="inner-circle">
                    <div className="check-mark"></div>
                </div>
            </div>
            <h1 style={{fontWeight: "900", fontSize: "26px", marginBottom: "10px"}}>{t('ادخل رقم الشهادة')}</h1>
            <p style={{color: "var(--text-muted)", fontSize: "15px", marginBottom: "30px"}}>{t('كل شهادة ليها رقم ID فريد — تقدر تلاقيه في أسفل الشهادة')}</p>
            <label className="input-label">{t('رقم الشهادة')}</label>{' '}
<input type="text" id="cert-input" value={certId} onChange={(e) => setCertId(e.target.value)} className="custom-input" placeholder={t('مثال: CERT-2026-001234')} />
            <div className="search-row">
                <button className="verify-btn" onClick={viewCard}>
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    {t('تحقق')}
                </button>
                <p style={{color: "var(--text-muted)", fontSize: "13px", marginTop: "10px"}}>{t('أدخل رقم الشهادة الموجود في الشهادة الأصلية')}</p>
            </div>
            <div className="divider"><span>{t('أو')}</span></div>
            <button className="qr-btn">
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                </svg>
                {t('مسح QR Code')}
            </button>
        </div>
)}
        {cert && (
<div className="card-container flex-column justify-content-center align-items-center" id="result-card">
            <div className="outer-circle success-icon">
                <div className="inner-circle">
                    <div className="check-mark"></div>
                </div>
            </div>
            <h1 style={{color: "var(--success-color)", fontWeight: "900", fontSize: "26px", marginBottom: "5px"}}>{t('شهادة صالحة')}
            </h1>
            <div style={{background: "rgba(34, 197, 94, 0.15)", color: "var(--success-color)", padding: "5px 15px", borderRadius: "20px", fontSize: "13px", display: "inline-block", marginBottom: "30px"}}>
                {t('نشطة')}</div>
            <div className="info-grid text-white gap-3">
                <div className="info-box gap-3">
                    <div className="icon-side"><i className="fa-regular fa-user"></i></div>
                    <div><span className="info-label">{t('الاسم')}</span><span className="info-value">{cert.student}</span></div>
                </div>
                <div className="info-box gap-3">
                    <div className="icon-side"><i className="fa-solid fa-award"></i></div>
                    <div><span className="info-label">{t('الكورس')}</span><span className="info-value">{cert.course}</span></div>
                </div>
                <div className="info-box gap-3">
                    <div className="icon-side"><i className="fa-solid fa-shield"></i></div>
                    <div><span className="info-label">{t('رقم الشهادة')}</span><span className="info-value" id="display-id">{cert.code}</span>
                    </div>
                </div>
                <div className="info-box gap-3">
                    <div className="icon-side"><i className="fa-solid fa-calendar-days"></i></div>
                    <div><span className="info-label">{t('تاريخ الإصدار')}</span><span className="info-value">{new Date(cert.issuedAt).toLocaleDateString(locale)}</span>
                    </div>
                </div>
            </div>
            <button onClick={showSearch} className="btn mt-3">{t('تحقق من شهادة أخرى')}</button>
        </div>
)}
    </Page>
  );
}
