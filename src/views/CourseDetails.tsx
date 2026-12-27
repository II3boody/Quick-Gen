import { useParams } from 'next/navigation';
import Page from '../components/Page';
import Navbar from '../components/Navbar';
import LocaleLink from '../components/LocaleLink';
import { useI18n } from '../context/LocaleContext';
import Status from '../components/Status';
import CourseLessons from '../components/CourseLessons';
import useApi from '../hooks/useApi';
import { assetUrl } from '../lib/api';
import type { Course } from '../types';

export default function CourseDetails() {
  const { slug } = useParams<{ slug?: string[] }>();
  const id = slug?.at(-1);
  const { t } = useI18n();
  const { data, loading, error } = useApi<Course>('/api/courses');
  const course = data.find((c) => c.id === Number(id));

  return (
    <Page title={course?.title ?? 'تفاصيل الكورس'}>
      <Navbar />
      <main className="container py-5 text-white">
        {loading || error ? <Status error={error} /> : !course ? (
          <p className="text-center">{t('الكورس غير موجود.')} <LocaleLink href="/courses">{t('كل الكورسات')}</LocaleLink></p>
        ) : (
          <div className="row g-4 align-items-start">
            <img className="col-md-5 rounded" src={assetUrl(course.thumbnailUrl)} alt={course.title} />
            <div className="col-md-7">
              <h1>{course.title}</h1>
              <p>{course.description}</p>
              <p>{course.lessonsCount ?? 0} {t('درس')} · {course.duration ?? t('4 أسابيع')}</p>
              <p>{course.price ? `${t('السعر:')} ${course.price}` : t('مجاني')}</p>
              <CourseLessons courseId={course.id} />
            </div>
          </div>
        )}
      </main>
    </Page>
  );
}
