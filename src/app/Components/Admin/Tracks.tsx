'use client';

import AdminTable from '@/app/Components/Admin/AdminTable';

export default function Tracks() {
  return (
    <AdminTable title="المسارات" resource="paths" canCreate={true}
      columns={[['title', 'المسار'], ['coursesCount', 'الكورسات'], ['studentsCount', 'المشتركين'], ['price', 'السعر']]}
      fields={[{ key: 'title', label: 'العنوان بالعربية' }, { key: 'titleEn', label: 'العنوان بالإنجليزية', required: true },
        { key: 'description', label: 'الوصف بالعربية' }, { key: 'descriptionEn', label: 'الوصف بالإنجليزية' },
        { key: 'duration', label: 'المدة بالعربية' }, { key: 'durationEn', label: 'المدة بالإنجليزية' },
        { key: 'levelName', label: 'المستوى بالعربية' }, { key: 'levelNameEn', label: 'المستوى بالإنجليزية' },
        { key: 'price', label: 'السعر', type: 'number' }]} />
  );
}
