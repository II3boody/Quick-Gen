import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Page from '../components/Page';
import Navbar from '../components/Navbar';
import LocaleLink from '../components/LocaleLink';
import { useI18n } from '../context/LocaleContext';
import Status from '../components/Status';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

interface Details { title: string; description?: string; courses: { id: number; title: string; description?: string; duration?: string; lessonIds: number[] }[] }

export default function PathDetails() {
  const { slug } = useParams<{ slug?: string[] }>();
  const id = slug?.at(-1);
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
      <Navbar />
      <main className="container py-5 text-white">
        {!path ? <Status error={error} /> : (
          <>
            <h1 className="text-center">{path.title}</h1>
            <p className="text-center">{path.description}</p>
            <p>{t('التقدم الإجمالي:')} {percent}%</p>
            <div className="progress mb-4"><div className="progress-bar" style={{ width: `${percent}%` }} /></div>
            {path.courses.map((c, i) => (
              <div key={c.id} className="border rounded p-3 mb-3">
                <h3>{t('المستوى')} {i + 1}: {c.title}</h3>
                <p>{c.description}</p>
                <p>{c.lessonIds.length} {t('درس')} {c.duration}</p>
                <LocaleLink className="btn start" href={`/courses/${c.id}`}>{t('افتح الكورس')}</LocaleLink>
              </div>
            ))}
          </>
        )}
      </main>
    </Page>
  );
}
