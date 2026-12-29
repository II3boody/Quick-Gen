'use client';

import AdminTable from '@/app/Components/Admin/AdminTable';

export default function Lessons() {
  return (
    <AdminTable title="الدروس" resource="lessons" canCreate={true}
      columns={[['title', 'الدرس'], ['courseTitle', 'الكورس'], ['duration', 'المدة']]}
      fields={[{ key: 'title', label: 'العنوان بالعربية' }, { key: 'titleEn', label: 'العنوان بالإنجليزية', required: true },
        { key: 'duration', label: 'المدة بالعربية' }, { key: 'durationEn', label: 'المدة بالإنجليزية' },
        { key: 'courseId', label: 'الكورس', from: ['courses', 'title'] }]} />
  );
}
