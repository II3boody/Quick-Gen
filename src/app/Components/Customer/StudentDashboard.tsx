'use client';

import { useEffect, useState } from 'react';
import Page from '@/app/Components/Shared/Page';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import useAuth from '@/context/Auth/useAuth';
import { useToast } from '@/context/Toast/ToastProvider';
import { useLocale } from '@/context/Locale/LocaleProvider';
import { getStudentDashboard } from '@/services/dashboard';

export default function StudentDashboard() {
  const { user } = useAuth();
  const notify = useToast();
  const { locale } = useLocale();
  const L = (ar: string, en: string) => (locale === 'ar' ? ar : en);
  const [data, setData] = useState<Awaited<ReturnType<typeof getStudentDashboard>>>();

  useEffect(() => {
    getStudentDashboard().then(setData).catch((e) => notify(e.message, 'error'));
  }, [locale, notify]);

  const current = data?.courses.find((c) => c.next);
  const stats = data && [
    ['book-open', data.courses.length, L('كورساتك', 'Your courses')],
    ['circle-check', data.courses.reduce((n, c) => n + c.done, 0), L('دروس خلّصتها', 'Lessons done')],
    ['certificate', data.certificates.length, L('شهاداتك', 'Certificates')],
  ] as const;

  return (
    <Page title="QuickGen">
      <div className="dash">
        <h1>{L('أهلًا', 'Welcome')} {user?.name.split(' ')[0]}</h1>
        {!data ? <p>{L('بنحمّل تقدمك…', 'Loading your progress…')}</p> : <>
          <div className="dash-next">
            <div>
              <h2>{current ? current.next.title : data.courses.length ? L('خلّصت كل دروسك', 'You finished all your lessons') : L('ابدأ أول كورس ليك', 'Start your first course')}</h2>
              <p>{current ? current.title : L('اختار كورس وابدأ تتعلّم الذكاء الاصطناعي بشكل عملي.', 'Pick a course and learn AI by doing.')}</p>
            </div>
            <LocaleLink href={current ? `/courses/${current.id}` : '/courses'}>{current ? L('كمّل الدرس', 'Continue lesson') : L('تصفّح الكورسات', 'Browse courses')}</LocaleLink>
          </div>
          <div className="dash-stats">
            {stats!.map(([icon, value, label]) => (
              <div key={label} className="dash-stat"><i className={`fa-solid fa-${icon}`} aria-hidden="true" /><b>{value}</b><span>{label}</span></div>
            ))}
          </div>
          <div className="dash-cols">
            <section className="dash-panel" id="courses">
              <h2>{L('كورساتي', 'My courses')}</h2>
              {!data.courses.length && <p>{L('لسه مش مشترك في أي كورس.', 'You have no courses yet.')}</p>}
              {data.courses.map((c) => (
                <LocaleLink className="dash-row" key={c.id} href={`/courses/${c.id}`}>
                  <div><span>{c.title}</span><small>{c.done} / {c.lessons.length} {L('درس', 'lessons')}</small></div>
                  <div className="dash-bar"><i style={{ width: `${c.lessons.length ? (c.done / c.lessons.length) * 100 : 0}%` }} /></div>
                </LocaleLink>
              ))}
            </section>
            <section className="dash-panel">
              <h2>{L('شهاداتي', 'My certificates')}</h2>
              {!data.certificates.length && <p>{L('شهاداتك هتظهر هنا أول ما تصدر.', 'Certificates appear here once issued.')}</p>}
              {data.certificates.map((c) => (
                <div className="dash-item" key={c.code}>
                  <i className="fa-solid fa-certificate" aria-hidden="true" />
                  <div><span>{c.courseTitle}</span><small dir="ltr">{c.code}</small></div>
                </div>
              ))}
            </section>
          </div>
        </>}
      </div>
    </Page>
  );
}
