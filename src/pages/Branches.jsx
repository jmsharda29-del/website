import { MapPin, Phone, Clock, Navigation, Star } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Button from '../components/common/Button';
import Tbc from '../components/common/Tbc';
import { branches } from '../data/branches';
import { useLang } from '../lib/i18n';

const mapLink = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

export default function Branches() {
  const { t, tx } = useLang();
  return (
    <>
      <PageBanner title={t('nav.branches')} intro={t('branches.intro')} />
      <section className="section">
        <div className="wrap branch-grid">
          {branches.map((b) => (
            <article className={`branch-card${b.isHead ? ' head' : ''}`} key={b.id}>
              <div className="branch-map" aria-hidden="true">
                <svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMid slice">
                  <rect width="300" height="120" fill="#E6EDF7" />
                  <path d="M0 80 L300 60 M120 0 L150 120 M0 30 L300 40 M230 0 L210 120" stroke="#fff" strokeWidth="10" />
                  <path d="M0 80 L300 60" stroke="#F7D9B8" strokeWidth="6" />
                </svg>
                <MapPin className="pin" size={34} />
              </div>
              <div className="branch-body">
                <h2>{tx(b.name)} {b.isHead && <span className="badge"><Star size={12} aria-hidden="true" /> {t('common.headOffice')}</span>}</h2>
                <p><MapPin size={16} aria-hidden="true" /> {b.address ? tx(b.address) : <Tbc />}</p>
                <p><Phone size={16} aria-hidden="true" /> <a href={`tel:${b.phone.replace(/\s/g, '')}`}>{b.phone}</a></p>
                <p className="hours"><Clock size={16} aria-hidden="true" /> {b.hours ? tx(b.hours) : <Tbc />}</p>
                {b.mapQuery && (
                  <Button href={mapLink(b.mapQuery)} variant="outline" target="_blank" rel="noopener">
                    <Navigation size={16} aria-hidden="true" /> {t('btn.directions')}
                  </Button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
