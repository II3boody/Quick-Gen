import LocaleLink from './LocaleLink';
import type { Path } from '../types';
import { useI18n } from '../context/LocaleContext';

export default function PathCard({ path }: { path: Path }) {
  const { t } = useI18n();
  return (
    <div className="col-lg-4 col-md-6">
      <div className="path-card h-100 d-flex flex-column justify-content-between">
        <div>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <div className="icon d-inline-flex justify-content-center align-items-center">
              <i className={`fa-solid ${path.icon || 'fa-book-open'}`} />
            </div>
            <span className="custom-badge">{path.levelName || t('مبتدئ')}</span>
          </div>
          <h4 className="mt-4">{path.title}</h4>
          <p className="text-secondary">{path.description || t('وصف غير متاح')}</p>
          <div className="mb-4">
            <span className="info-badge">{path.coursesCount || 0} {t('كورسات')}</span>{' '}
            <span className="info-badge">{path.duration || t('6 أسابيع')}</span>{' '}
            <span className="info-badge">{path.price === 0 ? t('مجاني') : t('مدفوع')}</span>
          </div>
        </div>
        <LocaleLink className="btn start w-100" href={`/paths/${path.id}`}>{t('ابدأ المسار')}</LocaleLink>
      </div>
    </div>
  );
}
