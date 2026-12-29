import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import '../globals.scss';
import '../dashboard.scss';
import Providers from '../providers';
import { locales, type Locale } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'Quick Gen',
  description: 'Quick Gen — practical AI learning in Arabic and English.',
  icons: { icon: '/assets/imgs/div.logo-icon.svg' },
};

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        {locale === 'ar' && <link rel="stylesheet" href="/styles/bootstrap.rtl.min.css" />}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <Providers locale={locale as Locale}>{children}</Providers>
      </body>
    </html>
  );
}
