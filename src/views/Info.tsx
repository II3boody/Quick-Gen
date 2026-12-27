'use client';

import Page from '../components/Page';
import Navbar from '../components/Navbar';
import { useLocale } from '../context/LocaleContext';

type Text = { ar: string; en: string };
export const INFO: Record<string, { title: Text; body: [Text, Text][] }> = {
  '/privacy': { title: { ar: 'سياسة الخصوصية', en: 'Privacy policy' }, body: [
    [{ ar: 'البيانات اللي بنجمعها', en: 'What we collect' }, { ar: 'اسمك وبريدك الإلكتروني عند التسجيل، والرسائل اللي بتبعتها لنا.', en: 'Your name and email when you register, and the messages you send us.' }],
    [{ ar: 'بنستخدمها في إيه', en: 'How we use it' }, { ar: 'لإدارة حسابك وتقديم الكورسات والشهادات والرد على استفساراتك.', en: 'To run your account, provide courses and certificates, and answer your questions.' }],
    [{ ar: 'حقوقك', en: 'Your rights' }, { ar: 'تقدر تطلب تعديل بياناتك أو حذفها من صفحة تواصل معنا.', en: 'You can ask us to correct or delete your data through the contact page.' }],
  ] },
  '/terms': { title: { ar: 'شروط الاستخدام', en: 'Terms of use' }, body: [
    [{ ar: 'حسابك', en: 'Your account' }, { ar: 'أنت مسؤول عن الحفاظ على سرية كلمة المرور وعن النشاط اللي يتم من حسابك.', en: 'You are responsible for keeping your password safe and for activity on your account.' }],
    [{ ar: 'المحتوى', en: 'Content' }, { ar: 'محتوى الكورسات للاستخدام الشخصي، ولا يجوز إعادة نشره أو بيعه بدون إذن.', en: 'Course content is for personal use and may not be republished or sold without permission.' }],
  ] },
  '/refund': { title: { ar: 'سياسة الاسترداد', en: 'Refund policy' }, body: [
    [{ ar: 'طلب الاسترداد', en: 'Requesting a refund' }, { ar: 'ابعت طلبك من صفحة تواصل معنا مع اسم الكورس والبريد المسجل، وهنراجعه ونرد عليك.', en: 'Send your request through the contact page with the course name and your account email, and we will review it and reply.' }],
  ] },
  '/about': { title: { ar: 'معلومات عنا', en: 'About us' }, body: [
    [{ ar: 'Quick Gen', en: 'Quick Gen' }, { ar: 'منصة تعليمية متخصصة في تعليم الذكاء الاصطناعي بشكل عملي لكل المستويات.', en: 'A learning platform that teaches practical AI for every level.' }],
  ] },
};

export default function Info({ path }: { path: string }) {
  const { locale } = useLocale();
  const page = INFO[path];
  return (
    <Page title={page.title[locale]}>
      <Navbar />
      <main className="container py-5" style={{ maxWidth: 760 }}>
        <h1 className="fw-bold mb-4">{page.title[locale]}</h1>
        {page.body.map(([head, text]) => (
          <section key={head.en} className="mb-4">
            <h2 className="fs-5 fw-bold">{head[locale]}</h2>
            <p className="text-secondary">{text[locale]}</p>
          </section>
        ))}
      </main>
    </Page>
  );
}
