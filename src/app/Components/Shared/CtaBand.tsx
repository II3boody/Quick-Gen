'use client';

import LocaleLink from '@/app/Components/Shared/LocaleLink';
import useAuth from '@/context/Auth/useAuth';
import { useI18n } from '@/context/Locale/LocaleProvider';

// Sign-up invitation: guests only.
export default function CtaBand() {
  const { user, ready } = useAuth();
  const { t } = useI18n();
  if (!ready || user) return null;
  return (
    <section className="wrap">
      <div className="cta-band">
      <h2>{t('ابدأ رحلتك مع')} AI {t('الآن')}</h2>
      <p>{t('اكثر من 5000 شخص بدأوا بالفعل — إيه اللي بيوقفك؟')}</p>
      <LocaleLink href="/sign-up" className="btn">{t('ابدأ من الصفر مجاناً')}</LocaleLink>
      </div>
    </section>
  );
}
