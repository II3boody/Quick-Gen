'use client';

import useAuth from '@/context/Auth/useAuth';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import Page from '@/app/Components/Shared/Page';
import { api } from '@/lib/api';
import { useToast } from '@/context/Toast/ToastProvider';
import { useI18n } from '@/context/Locale/LocaleProvider';

type Row = Record<string, any>;
export interface Field { key: string; label: string; type?: 'number' | 'image'; from?: [resource: string, label: string]; required?: boolean }
interface Props { title: string; resource: string; columns: [key: string, label: string][]; fields: Field[]; canCreate?: boolean }

export default function AdminTable({ title, resource, columns, fields, canCreate = true }: Props) {
  const [rows, setRows] = useState<Row[]>([]);
  const [options, setOptions] = useState<Record<string, Row[]>>({});
  const [form, setForm] = useState<Row | null>(null);
  const notify = useToast();
  const { t } = useI18n();
  const { user } = useAuth();
  const url = `/api/admin/${resource}`;
  const report = useCallback((e: Error) => notify(e.message, 'error'), [notify]);
  const load = useCallback(() => api<Row[]>(url).then(setRows).catch(report), [report, url]);

  useEffect(() => {
    setRows([]); setForm(null); load();
    fields.forEach((f) => f.from && api<Row[]>(`/api/admin/${f.from[0]}`)
      .then((list) => setOptions((o) => ({ ...o, [f.key]: list }))).catch(report));
  }, [load]);

  const run = async (path: string, method: string, body?: Row) => {
    try { await api(path, method, body); setForm(null); await load(); }
    catch (e) { report(e as Error); }
  };
  const save = (e: FormEvent) => {
    e.preventDefault();
    run(form!.id ? `${url}/${form!.id}` : url, form!.id ? 'PATCH' : 'POST', form!);
  };

  return (
    <Page title="QuickGen">
      <div className="dash">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4>{t(title)}</h4>
              {canCreate && <button className="btn btn-primary-custom" onClick={() => setForm({})}>{t('إضافة')}</button>}
            </div>
            {form && (
              <form className="custom-card p-3 mb-3 row g-2" onSubmit={save}>
                {fields.map((f) => (
                  <label key={f.key} className="col-md-4">{t(f.label)}
                    {f.type === 'image' ? (
                      <input className="form-control" type="file" accept="image/png,image/jpeg,image/webp" onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const data = new FormData();
                        data.append('image', file);
                        try {
                          const { url } = await api<{ url: string }>('/api/admin/upload', 'POST', data);
                          setForm((old) => old && { ...old, [f.key]: url });
                        } catch (err) { report(err as Error); }
                      }} />
                    ) : f.from ? (
                      <select className="form-select" required={f.key !== 'pathId'} value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                        <option value="">{t('اختر')}</option>
                        {options[f.key]?.map((o) => <option key={o.id} value={o.id}>{o[f.from![1]]}</option>)}
                      </select>
                    ) : (
                      <input className="form-control" type={f.type ?? 'text'} min={0} required={f.required ?? ['title', 'titleEn', 'name', 'email', 'price'].includes(f.key)}
                        value={form[f.key] ?? ''} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                    )}
                  </label>
                ))}
                <div className="col-12 d-flex gap-2">
                  <button className="btn btn-primary-custom">{t('حفظ')}</button>
                  <button type="button" className="btn btn-cancel" onClick={() => setForm(null)}>{t('إلغاء')}</button>
                </div>
              </form>
            )}
            <div className="custom-card p-0 table-responsive">
              <table className="table">
                <thead><tr>{columns.map(([k, l]) => <th key={k}>{t(l)}</th>)}<th>{t('الحالة')}</th><th>{t('الإجراءات')}</th></tr></thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      {columns.map(([k]) => <td key={k}>{row[k] ?? '—'}</td>)}
                      <td><button className="btn btn-sm status-active" disabled={resource === 'users' && row.email === user?.email} onClick={() => run(`${url}/${row.id}`, 'PATCH', { active: !row.active })}>{row.active ? t('نشط') : t('موقوف')}</button></td>
                      <td>
                        {fields.length > 0 && <button className="btn btn-sm btn-edit" onClick={() => setForm(row)}>{t('تعديل')}</button>}{' '}
                        <button className="btn btn-sm btn-delete" disabled={resource === 'users' && row.email === user?.email} onClick={() => notify(t('تأكيد الحذف؟'), 'warning', {
                          label: t('حذف'),
                          onClick: () => { void run(`${url}/${row.id}`, 'DELETE'); },
                        })}>{t('حذف')}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
    </Page>
  );
}
