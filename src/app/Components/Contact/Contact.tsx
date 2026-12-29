'use client';

import type { FormEvent } from 'react';
import useAuth from '@/context/Auth/useAuth';
import PageHead from '@/app/Components/Shared/PageHead';
import { api } from '@/lib/api';
import Page from '@/app/Components/Shared/Page';
import { useToast } from '@/context/Toast/ToastProvider';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function Contact() {
  const notify = useToast();
  const { user } = useAuth();
  const { t } = useI18n();
  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      await api('/api/contact', 'POST', Object.fromEntries(new FormData(form)));
      form.reset();
      notify(t('تم إرسال رسالتك'), 'success');
    } catch (err) { notify((err as Error).message, 'error'); }
  };
  const info = [
    ['fa-envelope', 'البريد الإلكتروني', 'info@ailearning.com'],
    ['fa-phone', 'الهاتف', '+966 50 123 4567'],
    ['fa-clock', 'ساعات العمل', t('السبت - الخميس: 9ص - 6م')],
  ];
  return (
    <Page title="تواصل معانا">
      <section className="wrap block">
        <PageHead title="تواصل" accent="معنا" />
        <div className="detail">
          <form className="contact-form" onSubmit={send} key={user?.email ?? 'guest'}>
            <label>{t('الاسم')}<input name="name" required defaultValue={user?.name} placeholder={t('أدخل اسمك')} /></label>
            <label>{t('البريد الإلكتروني')}<input type="email" name="email" required defaultValue={user?.email} placeholder={t('أدخل بريدك الإلكتروني')} /></label>
            <label>{t('الموضوع')}<input name="subject" required placeholder={t('موضوع الرسالة')} /></label>
            <label>{t('الرسالة')}<textarea rows={5} name="body" required placeholder={t('اكتب رسالتك هنا...')} /></label>
            <button type="submit" className="btn start">{t('إرسال الرسالة')} <i className="fa-solid fa-paper-plane" aria-hidden="true" /></button>
          </form>
          <aside className="contact-info">
            {info.map(([icon, label, value]) => (
              <div className="info-card" key={label}>
                <span className="icon"><i className={`fa-solid ${icon}`} aria-hidden="true" /></span>
                <div><h5>{t(label)}</h5><p dir="auto">{value}</p></div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </Page>
  );
}
