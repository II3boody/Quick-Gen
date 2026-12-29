'use client';

import AdminTable from '@/app/Components/Admin/AdminTable';

export default function Users() {
  return (
    <AdminTable title="المستخدمين" resource="users" canCreate={false}
      columns={[['name', 'الاسم'], ['email', 'البريد'], ['createdAt', 'تاريخ التسجيل']]}
      fields={[{ key: 'name', label: 'الاسم' }, { key: 'email', label: 'البريد' }]} />
  );
}
