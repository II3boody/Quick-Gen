'use client';

import { useI18n } from '@/context/Locale/LocaleProvider';

export default function Status({ error }: { error: boolean }) {
  const { t } = useI18n();
  return (
    <div className={`${error ? 'text-danger' : 'text-white'} text-center w-100 py-5`}>
      {error ? t('عذراً، حدث خطأ في تحميل البيانات.') : t('جاري التحميل...')}
    </div>
  );
}
