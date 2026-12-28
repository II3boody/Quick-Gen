import { useEffect, useState } from 'react';
import Page from '../components/Page';
import Sidebar from '../components/Sidebar';
import LocaleLink from '../components/LocaleLink';
import { api } from '../lib/api';
import { useToast } from '../context/ToastContext';
import { useLocale } from '../context/LocaleContext';

type Row = Record<string, any>;

export default function Overview() {
  const notify = useToast();
  const { locale } = useLocale();
  const L = (ar: string, en: string) => (locale === 'ar' ? ar : en);
  const [data, setData] = useState<{ stats: Row; courses: Row[]; messages: Row[] }>();

  useEffect(() => {
    Promise.all([api<Row>('/api/admin/stats'), api<Row[]>('/api/admin/courses'), api<Row[]>('/api/admin/messages')])
      .then(([stats, courses, messages]) => setData({ stats, courses, messages }))
      .catch((e) => notify(e.message, 'error'));
  }, [notify, locale]);

  const top = [...(data?.courses ?? [])].sort((a, b) => b.studentsCount - a.studentsCount).slice(0, 5);
  const max = Math.max(1, ...top.map((c) => Number(c.studentsCount)));
  const unread = data?.messages.filter((m) => !m.isRead) ?? [];
  const empty = data?.courses.filter((c) => !Number(c.lessonsCount)) ?? [];
  const stats = [['users', L('الطلاب', 'Students'), '/admin/users'], ['paths', L('المسارات النشطة', 'Active paths'), '/admin/tracks'],
    ['courses', L('الكورسات', 'Courses'), '/admin/courses'], ['certificates', L('الشهادات الصادرة', 'Certificates issued'), '/admin/certificates']];

  return (
    <Page title="QuickGen">
      <Sidebar />
      <main className="main-content dash">
        <h1>{L('حال المنصة النهارده', 'The platform today')}</h1>
        <div className="dash-stats">
          {stats.map(([key, label, href]) => (
            <LocaleLink key={key} href={href}><b>{data?.stats[key] ?? '…'}</b><span>{label}</span></LocaleLink>
          ))}
        </div>
        {data && <div className="dash-cols">
          <section>
            <h2>{L('أكثر الكورسات اشتراكًا', 'Most enrolled courses')}</h2>
            {!top.length && <p>{L('لسه مفيش كورسات.', 'No courses yet.')}</p>}
            {top.map((c) => (
              <div className="dash-row" key={c.id}>
                <div><span>{c.title}</span><small>{c.studentsCount} {L('طالب', 'students')}</small></div>
                <div className="dash-bar"><i style={{ width: `${(Number(c.studentsCount) / max) * 100}%` }} /></div>
              </div>
            ))}
          </section>
          <section>
            <h2>{L('محتاج منك', 'Needs your attention')}</h2>
            {!unread.length && !empty.length && <p>{L('كله تمام، مفيش حاجة معلّقة.', 'All clear, nothing pending.')}</p>}
            {unread.slice(0, 4).map((m) => (
              <LocaleLink className="dash-item" key={m.id} href="/admin/messages">
                <span>{m.subject}</span><small>{L('رسالة من', 'Message from')} {m.name}</small>
              </LocaleLink>
            ))}
            {empty.slice(0, 4).map((c) => (
              <LocaleLink className="dash-item" key={`c${c.id}`} href="/admin/lessons">
                <span>{c.title}</span><small>{L('كورس من غير دروس', 'Course has no lessons')}</small>
              </LocaleLink>
            ))}
          </section>
        </div>}
      </main>
    </Page>
  );
}
