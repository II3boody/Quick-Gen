'use client';

import { useEffect, useState } from 'react';
import Page from '@/app/Components/Shared/Page';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useToast } from '@/context/Toast/ToastProvider';
import { useLocale } from '@/context/Locale/LocaleProvider';
import { getAdminOverview, type AdminOverview } from '@/services/dashboard';

export default function Overview() {
  const notify = useToast();
  const { locale } = useLocale();
  const L = (ar: string, en: string) => (locale === 'ar' ? ar : en);
  const [data, setData] = useState<AdminOverview>();

  useEffect(() => {
    getAdminOverview().then(setData).catch((e) => notify(e.message, 'error'));
  }, [notify, locale]);

  const top = [...(data?.courses ?? [])].sort((a, b) => b.studentsCount - a.studentsCount).slice(0, 5);
  const max = Math.max(1, ...top.map((c) => Number(c.studentsCount)));
  const unread = data?.messages.filter((m) => !m.isRead) ?? [];
  const empty = data?.courses.filter((c) => !Number(c.lessonsCount)) ?? [];
  const stats = [
    ['users', 'users', L('الطلاب', 'Students'), '/admin/users'], ['paths', 'route', L('المسارات النشطة', 'Active paths'), '/admin/tracks'],
    ['courses', 'book-open', L('الكورسات', 'Courses'), '/admin/courses'], ['certificates', 'certificate', L('الشهادات الصادرة', 'Certificates issued'), '/admin/certificates'],
  ];

  return (
    <Page title="QuickGen">
      <div className="dash">
        <h1>{L('حال المنصة النهارده', 'The platform today')}</h1>
        <div className="dash-stats">
          {stats.map(([key, icon, label, href]) => (
            <LocaleLink key={key} href={href} className="dash-stat">
              <i className={`fa-solid fa-${icon}`} aria-hidden="true" /><b>{data?.stats[key] ?? '…'}</b><span>{label}</span>
            </LocaleLink>
          ))}
        </div>
        {data && <div className="dash-cols">
          <section className="dash-panel">
            <h2>{L('أكثر الكورسات اشتراكًا', 'Most enrolled courses')}</h2>
            {!top.length && <p>{L('لسه مفيش كورسات. ضيف أول كورس من صفحة الكورسات.', 'No courses yet. Add one from the Courses page.')}</p>}
            {top.map((c) => (
              <div className="dash-row" key={c.id}>
                <div><span>{c.title}</span><small>{c.studentsCount} {L('طالب', 'students')}</small></div>
                <div className="dash-bar"><i style={{ width: `${(Number(c.studentsCount) / max) * 100}%` }} /></div>
              </div>
            ))}
          </section>
          <section className="dash-panel">
            <h2>{L('محتاج منك', 'Needs your attention')}</h2>
            {!unread.length && !empty.length && <p>{L('كله تمام، مفيش حاجة معلّقة.', 'All clear, nothing pending.')}</p>}
            {unread.slice(0, 4).map((m) => (
              <LocaleLink className="dash-item" key={m.id} href="/admin/messages">
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                <div><span>{m.subject}</span><small>{L('رسالة من', 'Message from')} {m.name}</small></div>
              </LocaleLink>
            ))}
            {empty.slice(0, 4).map((c) => (
              <LocaleLink className="dash-item" key={`c${c.id}`} href="/admin/lessons">
                <i className="fa-solid fa-circle-exclamation" aria-hidden="true" />
                <div><span>{c.title}</span><small>{L('كورس من غير دروس', 'Course has no lessons')}</small></div>
              </LocaleLink>
            ))}
          </section>
        </div>}
      </div>
    </Page>
  );
}
