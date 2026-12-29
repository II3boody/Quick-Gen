'use client';

import LocaleLink from '@/app/Components/Shared/LocaleLink';
import type { Path } from '@/types';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function PathCard({ path }: { path: Path }) {
  const { t } = useI18n();
  return (
    <article className="path-card">
      <div className="card-top">
        <span className="icon"><i className={`fa-solid ${path.icon || 'fa-book-open'}`} aria-hidden="true" /></span>
        <span className="custom-badge">{path.levelName || t('مبتدئ')}</span>
      </div>
      <h3>{path.title}</h3>
      <p>{path.description || t('وصف غير متاح')}</p>
      <div className="meta">
        <span>{path.coursesCount || 0} {t('كورسات')}</span>
        <span>{path.duration || t('6 أسابيع')}</span>
        <span>{path.price === 0 ? t('مجاني') : t('مدفوع')}</span>
      </div>
      <LocaleLink className="btn start" href={`/paths/${path.id}`}>{t('ابدأ المسار')}</LocaleLink>
    </article>
  );
}
