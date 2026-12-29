'use client';

import { useI18n } from '@/context/Locale/LocaleProvider';

export default function PageHead({ title, accent, text }: { title: string; accent?: string; text?: string }) {
  const { t } = useI18n();
  return (
    <header className="page-head">
      <h1>{t(title)} {accent && <span className="primary-text">{t(accent)}</span>}</h1>
      {text && <p>{t(text)}</p>}
    </header>
  );
}
