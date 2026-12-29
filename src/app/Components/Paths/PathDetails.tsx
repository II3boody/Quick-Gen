'use client';

import PageHead from '@/app/Components/Shared/PageHead';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Page from '@/app/Components/Shared/Page';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useI18n } from '@/context/Locale/LocaleProvider';
import Status from '@/app/Components/Shared/Status';
import useAuth from '@/context/Auth/useAuth';
import { api } from '@/lib/api';

interface Details { title: string; description?: string; courses: { id: number; title: string; description?: string; duration?: string; lessonIds: number[] }[] }

export default function PathDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useI18n();
  const { user } = useAuth();
  const [path, setPath] = useState<Details>();
  const [done, setDone] = useState<number[]>([]);
  const [error, setError] = useState(false);

  useEffect(() => {
    setPath(undefined); setError(false);
    api<Details>(`/api/paths/${id}`).then(setPath).catch(() => setError(true));
    if (user) api<{ lessons: number[] }>('/api/me/progress').then((p) => setDone(p.lessons)).catch(() => setDone([]));
  }, [id, user]);

  const all = path?.courses.flatMap((c) => c.lessonIds) ?? [];
  const percent = all.length ? Math.round((all.filter((l) => done.includes(l)).length / all.length) * 100) : 0;

  return (
    <Page title={path?.title ?? 'QuickGen'}>
      <main className="wrap block narrow">
        {!path ? <Status error={error} /> : (
          <>
            <PageHead title={path.title} text={path.description} />
            {user?.role === 'student' && <>
              <p>{t('التقدم الإجمالي:')} {percent}%</p>
              <div className="progress mb-4"><div className="progress-bar" style={{ width: `${percent}%` }} /></div>
            </>}
            <ol className="steps">
              {path.courses.map((c, i) => (
                <li key={c.id} className="card">
                  <span className="custom-badge">{t('المستوى')} {i + 1}</span>
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                  <div className="meta"><span>{c.lessonIds.length} {t('درس')}</span>{c.duration && <span>{c.duration}</span>}</div>
                  <LocaleLink className="btn start" href={`/courses/${c.id}`}>{t('افتح الكورس')}</LocaleLink>
                </li>
              ))}
            </ol>
          </>
        )}
      </main>
    </Page>
  );
}
