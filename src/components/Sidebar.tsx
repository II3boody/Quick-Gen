import ActiveLink from './ActiveLink';
import { useAuth } from '../context/AuthContext';
import { useI18n } from '../context/LocaleContext';

export default function Sidebar() {
  const { user } = useAuth();
  const { t } = useI18n();
  return (
<aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo-section">
                    <i className="fa-solid fa-bolt"></i>{' '}
<span className="logo-text">QuickGen</span>
                </div>
                <span className="admin-badge">{t('مدير')}</span>
            </div>
            <div className="menu-group">
                <h3 className="group-title">{t('الرئيسي')}</h3>
                <ActiveLink href="/admin" end className="menu-item d-block">
                    <i className="fa-solid fa-table-cells-large"></i>{' '}
<span>{t('نظرة عامة')}</span>
                </ActiveLink>{' '}
<ActiveLink href="/admin/users" end className="menu-item d-block">
                    <i className="fa-solid fa-users"></i>{' '}
<span>{t('المستخدمين')}</span>
                </ActiveLink>
            </div>
            <div className="menu-group">
                <h3 className="group-title">{t('المحتوى')}</h3>
                <ActiveLink href="/admin/tracks" end className="menu-item d-block">
                    <i className="fa-solid fa-layer-group"></i>{' '}
<span>{t('المسارات')}</span>
                </ActiveLink>{' '}
<ActiveLink href="/admin/courses" end className="menu-item d-block">
                    <i className="fa-solid fa-book"></i>{' '}
<span>{t('الكورسات')}</span>
                </ActiveLink>{' '}
<ActiveLink href="/admin/lessons" end className="menu-item d-block">
                    <i className="fa-solid fa-video"></i>{' '}
<span>{t('الدروس')}</span>
                </ActiveLink>
            </div>
            <div className="menu-group">
                <h3 className="group-title">{t('أخرى')}</h3>
                <ActiveLink href="/admin/messages" className="menu-item d-block">{t('رسائل التواصل')}</ActiveLink>
                <ActiveLink href="/admin/certificates" end className="menu-item d-block">
                    <i className="fa-solid fa-certificate"></i>{' '}
<span>{t('الشهادات')}</span>
                </ActiveLink>
            </div>
            <div className="user-profile">
                <div>
                    <div>{user?.name ?? t('عبده جمال')}</div>
                    <small style={{color: "var(--accent)"}}>{t('مدير')}</small>
                </div>
            </div>
        </aside>
  );
}
