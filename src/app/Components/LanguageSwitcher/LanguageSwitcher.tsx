'use client';

import { usePathname } from 'next/navigation';
import LocaleLink from '@/app/Components/Shared/LocaleLink';
import { useLocale } from '@/context/Locale/LocaleProvider';

export default function LanguageSwitcher() {
  const pathname = usePathname() ?? '/';
  const { locale } = useLocale();
  const target = locale === 'ar' ? 'en' : 'ar';

  return (
    <LocaleLink href={pathname} locale={target} lang={target} className="language-switcher"
      aria-label={locale === 'ar' ? 'Switch language to English' : 'بدّل اللغة إلى العربية'}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </svg>
      <span>{target === 'en' ? 'EN' : 'عربي'}</span>
    </LocaleLink>
  );
}
