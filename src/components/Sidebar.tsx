import ActiveLink from './ActiveLink';
import LocaleLink from './LocaleLink';
import LanguageSwitcher from './LanguageSwitcher';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/LocaleContext';

type Item = [href: string, icon: string, ar: string, en: string];
const ADMIN: Item[] = [
  ['/admin', 'gauge-high', 'نظرة عامة', 'Overview'], ['/admin/users', 'users', 'الطلاب', 'Students'],
  ['/admin/tracks', 'route', 'المسارات', 'Paths'], ['/admin/courses', 'book-open', 'الكورسات', 'Courses'],
  ['/admin/lessons', 'circle-play', 'الدروس', 'Lessons'], ['/admin/messages', 'envelope', 'الرسائل', 'Messages'],
  ['/admin/certificates', 'certificate', 'الشهادات', 'Certificates'],
];
const STUDENT: Item[] = [
  ['/dashboard', 'house', 'لوحتي', 'My dashboard'], ['/courses', 'book-open', 'الكورسات', 'Courses'],
  ['/paths', 'route', 'المسارات', 'Paths'], ['/prompt', 'wand-magic-sparkles', 'مولّد البرومبت', 'Prompt generator'],
  ['/verify', 'certificate', 'التحقق من شهادة', 'Verify certificate'],
];

export default function Sidebar() {
  const { user, signOut } = useAuth();
  const { locale } = useI18n();
  const ar = locale === 'ar';
  return (
    <aside className="dash-side">
      <LocaleLink href="/" className="dash-brand" dir="ltr">
        <img src="/assets/imgs/div.logo-icon.svg" alt="" /> Quick Gen
      </LocaleLink>
      <nav>
        {(user?.role === 'admin' ? ADMIN : STUDENT).map(([href, icon, a, e]) => (
          <ActiveLink key={href} href={href} end className="dash-link">
            <i className={`fa-solid fa-${icon}`} aria-hidden="true" />{ar ? a : e}
          </ActiveLink>
        ))}
      </nav>
      <div className="dash-me">
        <strong>{user?.name}</strong>
        <LanguageSwitcher />
        <button type="button" onClick={signOut}>{ar ? 'تسجيل الخروج' : 'Sign out'}</button>
      </div>
    </aside>
  );
}
