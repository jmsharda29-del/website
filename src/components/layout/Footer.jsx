import { MapPin, Phone, Mail } from 'lucide-react';
import EmailLink from '../common/EmailLink';
import Logo from './Logo';
import Tbc from '../common/Tbc';
import { Facebook, Instagram, Youtube } from '../common/Icon';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

// Slim footer: address, contact, social links, sitemap link, registration note
export default function Footer() {
  const { t, tx } = useLang();
  const s = siteConfig.social;
  const social = [[s.facebook, 'Facebook', Facebook], [s.instagram, 'Instagram', Instagram], [s.youtube, 'YouTube', Youtube]].filter(([u]) => u);
  const links = [
    ['nav.about', '#about'], ['nav.deposits', '#deposits'], ['nav.loans', '#loans'],
    ['nav.rates', '#rates'], ['nav.calculators', '#calculators'], ['nav.contact', '#contact'], ['nav.sitemap', '#sitemap'],
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Logo light />
          <p className="footer-tags">{tx(siteConfig.taglines.dreams)} · {tx(siteConfig.taglines.drops)}</p>
          <p className="footer-addr"><MapPin size={16} aria-hidden="true" /> {siteConfig.address ? tx(siteConfig.address) : <Tbc />}</p>
        </div>
        <div>
          <h3>{t('footer.quick')}</h3>
          <ul className="footer-links">
            {links.map(([k, h]) => <li key={h}><a href={h}>{t(k)}</a></li>)}
          </ul>
        </div>
        <div>
          <h3>{t('footer.contact')}</h3>
          {siteConfig.phones.map((p) => (
            <p key={p.href}><a href={`tel:${p.href}`}><Phone size={15} aria-hidden="true" /> {p.number}</a> <small className="ph-label">{tx(p.label)}</small></p>
          ))}
          <p><Mail size={15} aria-hidden="true" /> {siteConfig.email ? <EmailLink /> : <Tbc />}</p>
          {social.length > 0 && (
            <>
              <h3 className="mt">{t('footer.follow')}</h3>
              <div className="social">
                {social.map(([u, label, I]) => <a key={label} href={u} target="_blank" rel="noopener" aria-label={label}><I /></a>)}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap">
          <p>{t('footer.registration', { no: siteConfig.registrationNo, y: tx(siteConfig.established) })}</p>
          <p>© {new Date().getFullYear()} {tx(siteConfig.name)}. {t('footer.rights')}</p>
          {siteConfig.demoNote && <p className="demo-note">{tx(siteConfig.demoNote)}</p>}
        </div>
      </div>
    </footer>
  );
}
