'use client';

import AdminTable from '@/app/Components/Admin/AdminTable';

export default function Certificates() {
  return (
    <AdminTable title="الشهادات" resource="certificates" canCreate={true}
      columns={[['code', 'رقم الشهادة'], ['student', 'الطالب'], ['courseTitle', 'الكورس'], ['issuedAt', 'تاريخ الإصدار']]}
      fields={[{ key: 'userId', label: 'الطالب', from: ['users', 'name'] }, { key: 'courseId', label: 'الكورس', from: ['courses', 'title'] }]} />
  );
}
