import { useEffect, useState } from 'react';
import { Phone, ArrowUp } from 'lucide-react';
import { WhatsApp } from './Icon';
import Chatbot from './Chatbot';
import { siteConfig, mainPhone } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

export default function FloatingActions() {
  const { t } = useLang();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const on = () => setShowTop(scrollY > 600);
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  return (
    <>
    <div className="floating">
      <Chatbot />
      <a className="fab fab-wa" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener" aria-label={t('btn.whatsapp')} title={t('btn.whatsapp')}>
        <WhatsApp />
      </a>
      <a className="fab fab-call" href={`tel:${mainPhone.href}`} aria-label={`${t('btn.call')} ${mainPhone.number}`} title={mainPhone.number}>
        <Phone size={22} />
      </a>
      <button
        className={`fab fab-top${showTop ? ' show' : ''}`}
        onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label={t('btn.backToTop')}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={22} />
      </button>
    </div>
    {/* Phone: fixed bottom bar instead of floating buttons */}
    <div className="mobile-bar">
      <a className="mb-call" href={`tel:${mainPhone.href}`}><Phone size={20} aria-hidden="true" /> {t('btn.callShort')}</a>
      <a className="mb-wa" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener"><WhatsApp /> {t('btn.waShort')}</a>
    </div>
    </>
  );
}
