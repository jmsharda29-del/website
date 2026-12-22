import { useEffect, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import Logo from './Logo';
import Button from '../common/Button';
import { navItems, megaLinks } from './navItems';
import { useLang } from '../../lib/i18n';

export default function MobileMenu({ open, onClose }) {
  const { t, tx } = useLang();
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const key = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open, onClose]);

  return (
    <div className={`mobile-menu${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="mobile-backdrop" onClick={onClose} />
      <div className="mobile-panel" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
        <div className="mobile-head">
          <Logo />
          <button className="icon-btn" onClick={onClose} aria-label={t('nav.close')} tabIndex={open ? 0 : -1}><X size={26} /></button>
        </div>
        <ul>
          {navItems.map((item) => {
            const kids = item.type === 'mega'
              ? [{ label: t(item.allKey), href: item.href }, ...megaLinks(item, t, tx)]
              : item.children?.map((c) => ({ label: t(c.key), href: c.href }));
            const isOpen = expanded === item.href;
            return (
              <li key={item.href}>
                {kids ? (
                  <>
                    <button className="mobile-parent" onClick={() => setExpanded(isOpen ? null : item.href)} aria-expanded={isOpen} tabIndex={open ? 0 : -1}>
                      {t(item.key)} <ChevronDown size={18} className={isOpen ? 'rot' : ''} />
                    </button>
                    {isOpen && (
                      <ul className="mobile-sub">
                        {kids.map((k) => (
                          <li key={k.href}>
                            {k.group && <span className="mobile-group">{k.group}</span>}
                            <a href={k.href} className={k.featured ? 'featured' : ''}>{k.featured && '★ '}{k.label}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a href={item.href} tabIndex={open ? 0 : -1}>{t(item.key)}</a>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mobile-cta">
          <Button href="#contact" variant="secondary" tabIndex={open ? 0 : -1}>{t('btn.contactUs')}</Button>
        </div>
      </div>
    </div>
  );
}
