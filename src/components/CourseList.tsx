import LocaleLink from './LocaleLink';
import useApi from '../hooks/useApi';
import { assetUrl } from '../lib/api';
import type { Course } from '../types';
import Status from './Status';
import { useI18n } from '../context/LocaleContext';

export default function CourseList() {
  const { t } = useI18n();
  const { data, loading, error } = useApi<Course>('/api/courses');
  return (
    <div className="d-grid gap-4" id="coursesContainer">
      {loading || error ? <Status error={error} /> : data.map((course) => (
        <div key={course.id} className="card h-100 position-relative overflow-hidden">
          <img src={assetUrl(course.thumbnailUrl)} className="card-img-top" alt={course.title} style={{ height: 200, objectFit: 'cover' }} />
          <div className="card-actions position-absolute top-0 start-0 m-2 d-flex gap-2">
            <button className="btn btn-light btn-sm shadow"><h6>{t('المستوى')} {course.level || t('الأول')}</h6></button>
          </div>
          <div className="card-body">
            <h5 className="card-title py-3">{course.title}</h5>
            <h6 className="card-subtitle mb-2 text-secondary">{course.description}</h6>
            <div className="info text-black fs-6 d-flex justify-content-between">
              <div>
                <span><i className="fa-regular fa-clock" /> <p className="d-inline-block m-0 py-2">{course.duration || t('4 أسابيع')}</p></span>
                <br />
                <span><i className="fa-solid fa-book-open" /> <p className="d-inline-block m-0 py-1">{course.studentsCount || 0}</p></span>
              </div>
              <div>
                <span><i className="fa-solid fa-user-group" /> <p className="d-inline-block m-0 py-2">{course.lessonsCount || 0} {t('درس')}</p></span>
                <br />
                <span><i className="fa-solid fa-star star text-warning" /> <p className="d-inline-block m-0 py-1">{course.rating || '4.9'}</p></span>
              </div>
            </div>
            <div className="cta">
              <LocaleLink className="btn start w-100 my-3" href={`/courses/${course.id}`}>{course.price ? t('شراء الآن') : t('ابدأ الآن')}</LocaleLink>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
