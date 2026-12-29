'use client';

import { useParams } from 'next/navigation';
import Page from '@/app/Components/Shared/Page';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useI18n } from '@/context/Locale/LocaleProvider';
import Status from '@/app/Components/Shared/Status';
import CourseLessons from '@/app/Components/Courses/CourseLessons';
import useApi from '@/hooks/useApi';
import { assetUrl } from '@/lib/api';
import type { Course } from '@/types';

export default function CourseDetails() {
  const { id } = useParams<{ id: string }>();
  const { t } = useI18n();
  const { data, loading, error } = useApi<Course>('/api/courses');
  const course = data.find((c) => c.id === Number(id));

  return (
    <Page title={course?.title ?? 'تفاصيل الكورس'}>
      <main className="wrap block">
        {loading || error ? <Status error={error} /> : !course ? (
          <p className="text-center">{t('الكورس غير موجود.')} <LocaleLink href="/courses">{t('كل الكورسات')}</LocaleLink></p>
        ) : (
          <div className="detail">
            <div>
              <h1>{course.title}</h1>
              <p className="text-secondary">{course.description}</p>
              <CourseLessons courseId={course.id} />
            </div>
            <aside className="card">
              <img src={assetUrl(course.thumbnailUrl)} alt="" />
              <div className="meta">
                <span>{course.lessonsCount ?? 0} {t('درس')}</span>
                <span>{course.duration ?? t('4 أسابيع')}</span>
                <span>{course.price ? `${t('السعر:')} ${course.price}` : t('مجاني')}</span>
              </div>
            </aside>
          </div>
        )}
      </main>
    </Page>
  );
}
