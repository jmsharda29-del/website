import { MapPin, Phone, Clock, Mail, Navigation } from 'lucide-react';
import EmailLink from '../common/EmailLink';
import Button from '../common/Button';
import Tbc from '../common/Tbc';
import { branches } from '../../data/branches';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

// Branch locator teaser + contact block (navy band)
export default function ContactBlock() {
  const { t, tx } = useLang();
  return (
    <section className="section navy">
      <div className="wrap contact-block">
        <div>
          <h2>{t('home.branchTitle')}</h2>
          <p className="lead">{t('home.branchSub')}</p>
          <ul className="branch-mini">
            {branches.map((b) => (
              <li key={b.id}>
                <MapPin size={18} aria-hidden="true" />
                <div>
                  <strong>{tx(b.name)}</strong>
                  <span>{b.address ? tx(b.address) : <Tbc />}</span>
                </div>
                {b.mapQuery && (
                  <a href={mapLink(b.mapQuery)} target="_blank" rel="noopener" aria-label={`${t('btn.directions')}: ${tx(b.name)}`}>
                    <Navigation size={18} aria-hidden="true" />
                  </a>
                )}
              </li>
            ))}
          </ul>
          <Button href="#branches" variant="light">{t('btn.allBranches')}</Button>
        </div>
        <div className="contact-card">
          <h3>{t('home.talk')}</h3>
          {siteConfig.phones.map((p) => (
            <p key={p.href}><Phone size={18} aria-hidden="true" /> <span><a href={`tel:${p.href}`}>{p.number}</a> <small className="ph-label">{tx(p.label)}</small></span></p>
          ))}
          <p><Mail size={18} aria-hidden="true" /> {siteConfig.email ? <EmailLink /> : <Tbc />}</p>
          <p className="hours"><Clock size={18} aria-hidden="true" /> {siteConfig.hours ? tx(siteConfig.hours) : <Tbc />}</p>
          <p><MapPin size={18} aria-hidden="true" /> {siteConfig.address ? tx(siteConfig.address) : <Tbc />}</p>
          <Button href="#contact" variant="secondary">{t('btn.contactUs')}</Button>
        </div>
      </div>
    </section>
  );
}
