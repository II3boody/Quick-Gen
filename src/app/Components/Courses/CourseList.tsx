'use client';

import { useState } from 'react';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import useApi from '@/hooks/useApi';
import { assetUrl } from '@/lib/api';
import type { Course } from '@/types';
import Status from '@/app/Components/Shared/Status';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function CourseList() {
  const { t } = useI18n();
  const { data, loading, error } = useApi<Course>('/api/courses');
  const [level, setLevel] = useState('');
  const levels = [...new Set(data.map((c) => String(c.level ?? '')).filter(Boolean))];
  return (
    <>
      {levels.length > 1 && (
        <div className="chips">
          {['', ...levels].map((l) => (
            <button key={l} type="button" className={`btn btn-sm${level === l ? ' start' : ''}`} aria-pressed={level === l} onClick={() => setLevel(l)}>
              {l || t('جميع الدورات')}
            </button>
          ))}
        </div>
      )}
      <div className="grid-3">
        {loading || error ? <Status error={error} /> : data.filter((c) => !level || String(c.level) === level).map((course) => (
          <article key={course.id} className="card course">
            <img src={assetUrl(course.thumbnailUrl)} alt="" />
            <div className="course-body">
              <span className="custom-badge">{t('المستوى')} {course.level || t('الأول')}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <div className="meta">
                <span><i className="fa-regular fa-clock" aria-hidden="true" /> {course.duration || t('4 أسابيع')}</span>
                <span><i className="fa-solid fa-book-open" aria-hidden="true" /> {course.lessonsCount || 0} {t('درس')}</span>
                <span><i className="fa-solid fa-user-group" aria-hidden="true" /> {course.studentsCount || 0}</span>
                <span><i className="fa-solid fa-star text-warning" aria-hidden="true" /> {course.rating || '4.9'}</span>
              </div>
              <LocaleLink className="btn start" href={`/courses/${course.id}`}>{course.price ? t('شراء الآن') : t('ابدأ الآن')}</LocaleLink>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
