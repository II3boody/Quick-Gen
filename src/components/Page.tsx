import { useEffect, type ReactNode } from 'react';
import { useI18n } from '../context/LocaleContext';
import LanguageSwitcher from './LanguageSwitcher';
import Footer from './Footer';

interface Props {
  title: string;
  children: ReactNode;
  footerDashboard?: boolean;
}

export default function Page({ title, children, footerDashboard = false }: Props) {
  const { t } = useI18n();

  useEffect(() => {
    document.title = t(title);
    window.scrollTo(0, 0);
  }, [t, title]);

  return (
    <div className="app-page">
      <LanguageSwitcher />
      {children}
      <Footer dashboard={footerDashboard} />
    </div>
  );
}
