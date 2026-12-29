'use client';

import { features } from '@/data/home';
import { useI18n } from '@/context/Locale/LocaleProvider';

export default function Features() {
  const { t } = useI18n();
  return (
    <div className="grid-3">
      {features.map((f) => (
        <article key={f.title} className="card feature">
          <span className="icon"><i className={`fa-solid ${f.icon}`} aria-hidden="true" /></span>
          <h3>{t(f.title)}</h3>
          <p>{t(f.description)}</p>
        </article>
      ))}
    </div>
  );
}
