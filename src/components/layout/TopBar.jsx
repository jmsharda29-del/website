import { Phone, Mail, Globe } from 'lucide-react';
import { siteConfig, mainPhone } from '../../data/siteConfig';
import EmailLink from '../common/EmailLink';
import { useLang } from '../../lib/i18n';

export default function TopBar() {
  const { lang, setLang, t, tx } = useLang();
  return (
    <div className="topbar">
      <div className="wrap">
        <div className="topbar-info">
          <a href={`tel:${mainPhone.href}`}><Phone size={14} aria-hidden="true" /> {mainPhone.number}</a>
          {siteConfig.email && <EmailLink className="hide-sm"><Mail size={14} aria-hidden="true" /> {siteConfig.email}</EmailLink>}
        </div>
        <button className="lang-btn" onClick={() => setLang(lang === 'en' ? 'mr' : 'en')} lang={lang === 'en' ? 'mr' : 'en'}>
          <Globe size={14} aria-hidden="true" /> {t('lang.switch')}
        </button>
      </div>
    </div>
  );
}
