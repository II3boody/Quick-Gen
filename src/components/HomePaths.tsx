import type { Path } from '../types';
import useApi from '../hooks/useApi';
import PathCard from './PathCard';
import LocaleLink from './LocaleLink';
import { useI18n } from '../context/LocaleContext';

// The whole section stays hidden until the API returns at least one path.
export default function HomePaths() {
  const { t } = useI18n();
  const { data } = useApi<Path>('/api/paths');
  if (!Array.isArray(data) || data.length === 0) return null;
  return (
    <>
      <div className="divder mt-5"><span></span></div>
      <section id="edu" className="py-5">
        <div className="container">
          <div className="text-center my-5">
            <h1 className="hero-title">
              <span className="text-white">{t('ابدأ من')}</span>{' '}
              <span className="primary-text">{t('أي مستوى')}</span>
            </h1>
            <p className="hero-subtitle">{t('مسارات متخصصة لكل مجال — اختار اللي يناسبك وابدأ')}</p>
          </div>
          <div className="row g-4 justify-content-center my-5" id="homePathsContainer">
            {data.slice(0, 3).map((path) => <PathCard key={path.id} path={path} />)}
          </div>
          <div className="text-center mt-4">
            <LocaleLink href="/paths" className="btn edu">{t('عرض جميع المسارات')}</LocaleLink>
          </div>
        </div>
      </section>
    </>
  );
}
