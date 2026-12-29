'use client';

import AdminTable from '@/app/Components/Admin/AdminTable';

export default function AdminCourses() {
  return (
    <AdminTable title="الكورسات" resource="courses" canCreate={true}
      columns={[['title', 'الكورس'], ['pathTitle', 'المسار'], ['lessonsCount', 'الدروس'], ['studentsCount', 'المشتركين']]}
      fields={[{ key: 'title', label: 'العنوان بالعربية' }, { key: 'titleEn', label: 'العنوان بالإنجليزية', required: true },
        { key: 'description', label: 'الوصف بالعربية' }, { key: 'descriptionEn', label: 'الوصف بالإنجليزية' },
        { key: 'duration', label: 'المدة بالعربية' }, { key: 'durationEn', label: 'المدة بالإنجليزية' },
        { key: 'thumbnailUrl', label: 'صورة الكورس', type: 'image' },
        { key: 'level', label: 'المستوى بالعربية' }, { key: 'levelEn', label: 'المستوى بالإنجليزية' },
        { key: 'price', label: 'السعر', type: 'number' }, { key: 'pathId', label: 'المسار', from: ['paths', 'title'] }]} />
  );
}
