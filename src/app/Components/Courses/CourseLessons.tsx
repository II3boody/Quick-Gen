'use client';

import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import useAuth from '@/context/Auth/useAuth';
import { api } from '@/lib/api';
import { useToast } from '@/context/Toast/ToastProvider';
import { localizePath, useLocale, useI18n } from '@/context/Locale/LocaleProvider';

export default function CourseLessons({ courseId }: { courseId: number }) {
  const { user } = useAuth();
  const router = useRouter();
  const notify = useToast();
  const { locale } = useLocale();
  const { t } = useI18n();
  const [lessons, setLessons] = useState<{ id: number; title: string; duration?: string }[]>([]);
  const [mine, setMine] = useState<{ courses: number[]; lessons: number[] }>({ courses: [], lessons: [] });
  const load = async () => { if (user?.role === 'student') await api<typeof mine>('/api/me/progress').then(setMine).catch((e) => notify(e.message, 'error')); };

  useEffect(() => {
    api<typeof lessons>(`/api/courses/${courseId}/lessons`).then(setLessons).catch(() => setLessons([]));
    load();
  }, [courseId, notify, user]);

  const post = (url: string) => api(url, 'POST').then(load).catch((e) => notify(e.message, 'error'));
  const enrolled = mine.courses.includes(courseId);

  return (
    <>
      {user?.role === 'admin' ? (
        <LocaleLink className="btn start mb-3" href="/admin/lessons">{t('الدروس')}</LocaleLink>
      ) : (
      <button className="btn start mb-3" disabled={enrolled}
        onClick={() => (user ? post(`/api/courses/${courseId}/enroll`) : router.push(`${localizePath('/sign-in', locale)}?next=/courses/${courseId}`))}>
        {enrolled ? t('أنت مشترك') : t('اشترك في الكورس')}
      </button>
      )}
      <ul className="list-group">
        {lessons.map((l) => (
          <li key={l.id} className="list-group-item d-flex justify-content-between">
            <span>{l.title} {l.duration}</span>
            {enrolled && (
              <button className="btn btn-sm btn-outline-primary" disabled={mine.lessons.includes(l.id)}
                onClick={() => post(`/api/lessons/${l.id}/complete`)}>
                {mine.lessons.includes(l.id) ? t('مكتمل ✓') : t('أكملت الدرس')}
              </button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
