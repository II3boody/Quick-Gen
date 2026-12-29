'use client';

import PageHead from '@/app/Components/Shared/PageHead';
import type { Path } from '@/types';
import useApi from '@/hooks/useApi';
import PathCard from '@/app/Components/Paths/PathCard';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useI18n } from '@/context/Locale/LocaleProvider';

// The whole section stays hidden until the API returns at least one path.
export default function HomePaths() {
  const { t } = useI18n();
  const { data } = useApi<Path>('/api/paths');
  if (!Array.isArray(data) || data.length === 0) return null;
  return (
    <section className="wrap block">
      <PageHead title="ابدأ من" accent="أي مستوى" text="مسارات متخصصة لكل مجال — اختار اللي يناسبك وابدأ" />
      <div className="grid-3">{data.slice(0, 3).map((path) => <PathCard key={path.id} path={path} />)}</div>
      <div className="actions"><LocaleLink href="/paths" className="btn">{t('عرض جميع المسارات')}</LocaleLink></div>
    </section>
  );
}
