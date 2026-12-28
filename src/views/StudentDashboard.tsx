import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Page from '../components/Page';
import Sidebar from '../components/Sidebar';
import LocaleLink from '../components/LocaleLink';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { localizePath, useLocale } from '../context/LocaleContext';

type Row = Record<string, any>;

export default function StudentDashboard() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const notify = useToast();
  const { locale } = useLocale();
  const L = (ar: string, en: string) => (locale === 'ar' ? ar : en);
  const [data, setData] = useState<{ courses: Row[]; certificates: Row[] }>();

  useEffect(() => {
    if (!ready) return;
    if (!user) { router.replace(localizePath('/sign-in', locale)); return; }
    (async () => {
      const [all, mine, certificates] = await Promise.all([
        api<Row[]>('/api/courses'), api<{ courses: number[]; lessons: number[] }>('/api/me/progress'), api<Row[]>('/api/me/certificates')]);
      const courses = await Promise.all(all.filter((c) => mine.courses.includes(c.id)).map(async (c) => {
        const lessons = (await api<Row[]>(`/api/courses/${c.id}/lessons`)).map((l) => ({ ...l, done: mine.lessons.includes(l.id) }));
        return { ...c, lessons, done: lessons.filter((l) => l.done).length, next: lessons.find((l) => !l.done) };
      }));
      setData({ courses, certificates });
    })().catch((e) => notify(e.message, 'error'));
  }, [ready, user, locale, router, notify]);

  if (!ready || !user) return null;
  const current = data?.courses.find((c) => c.next);

  return (
    <Page title="QuickGen">
      <Sidebar />
      <main className="main-content dash">
        <h1>{L('أهلًا', 'Welcome')} {user.name.split(' ')[0]}</h1>
        {!data ? <p>{L('بنحمّل تقدمك…', 'Loading your progress…')}</p> : <>
          <div className="dash-next">
            <div>
              <h2>{current ? current.next.title : data.courses.length ? L('خلّصت كل دروسك', 'You finished all your lessons') : L('ابدأ أول كورس ليك', 'Start your first course')}</h2>
              <p>{current ? current.title : L('اختار كورس وابدأ تتعلّم الذكاء الاصطناعي بشكل عملي.', 'Pick a course and learn AI by doing.')}</p>
            </div>
            <LocaleLink href={current ? `/courses/${current.id}` : '/courses'}>{current ? L('كمّل الدرس', 'Continue lesson') : L('تصفّح الكورسات', 'Browse courses')}</LocaleLink>
          </div>
          <div className="dash-cols">
            <section>
              <h2>{L('كورساتي', 'My courses')}</h2>
              {!data.courses.length && <p>{L('لسه مش مشترك في أي كورس.', 'You have no courses yet.')}</p>}
              {data.courses.map((c) => (
                <LocaleLink className="dash-row" key={c.id} href={`/courses/${c.id}`}>
                  <div><span>{c.title}</span><small>{c.done} / {c.lessons.length} {L('درس', 'lessons')}</small></div>
                  <div className="dash-steps">{c.lessons.map((l: Row) => <i key={l.id} className={l.done ? 'on' : ''} title={l.title} />)}</div>
                </LocaleLink>
              ))}
            </section>
            <section>
              <h2>{L('شهاداتي', 'My certificates')}</h2>
              {!data.certificates.length && <p>{L('شهاداتك هتظهر هنا أول ما تصدر.', 'Certificates appear here once issued.')}</p>}
              {data.certificates.map((c) => (
                <div className="dash-item" key={c.code}><span>{c.courseTitle}</span><small dir="ltr">{c.code}</small></div>
              ))}
            </section>
          </div>
        </>}
      </main>
    </Page>
  );
}
