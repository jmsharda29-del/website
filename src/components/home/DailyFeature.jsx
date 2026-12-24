import { Star, Calculator, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import { RateText } from '../common/Card';
import { dailyScheme as s } from '../../data/deposits';
import { siteConfig } from '../../data/siteConfig';
import { periodRange } from '../../lib/scheme';
import { useLang } from '../../lib/i18n';

// Flagship scheme banner (home page and deposits page) — all values from data/deposits.js
export default function DailyFeature() {
  const { t, tx, lang } = useLang();
  return (
    <section className="section daily-band">
      <div className="wrap daily-grid">
        <div>
          <span className="eyebrow-badge"><Star size={14} aria-hidden="true" /> {t('daily.flagship')}</span>
          <h2>{tx(s.name)}</h2>
          <p className="daily-tag">{tx(s.tagline)}</p>
          {s.tagline2 && <p className="daily-tag2">{tx(s.tagline2)}</p>}
          <div className="daily-stats">
            <div><span>{t('common.interest')} ({t('common.simple')})</span><strong><RateText scheme={s} /></strong></div>
            <div><span>{t('common.period')}</span><strong>{periodRange(s, lang)}{s.periodNote && <small> ({tx(s.periodNote)})</small>}</strong></div>
          </div>
          <p className="daily-drops">{tx(siteConfig.taglines.drops)}</p>
          <div className="hero-btns">
            <Button href={`#deposit-${s.slug}`} variant="secondary">{t('btn.viewDetails')} <ArrowRight size={16} aria-hidden="true" /></Button>
            <Button href="#calc-daily" variant="light"><Calculator size={16} aria-hidden="true" /> {t('btn.checkDaily')}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
