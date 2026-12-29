'use client';

import PageHead from '@/app/Components/Shared/PageHead';
import Page from '@/app/Components/Shared/Page';
import CourseList from '@/app/Components/Courses/CourseList';

export default function Courses() {
  return (
    <Page title="الكورسات">
      <section className="wrap block">
        <PageHead title="كورسات" accent="الذكاء الاصطناعي" text="كورسات شاملة مصممة لنقلك من مبتدئ إلى محترف في الذكاء الاصطناعي" />
        <CourseList />
      </section>
    </Page>
  );
}
