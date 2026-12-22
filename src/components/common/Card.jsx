import { ArrowRight, Star, Phone } from 'lucide-react';
import Icon from './Icon';
import Tbc from './Tbc';
import { useLang } from '../../lib/i18n';
import { rateRange, periodRange } from '../../lib/scheme';
import { mainPhone } from '../../data/siteConfig';

// Rate line used on cards, menus, tables and detail pages.
// Shows "Details coming soon" when the rate is not known or not confirmed.
export function RateText({ scheme, compact }) {
  const { t } = useLang();
  const r = rateRange(scheme);
  if (r == null) return null; // cards show a "Call for rates" button instead
  if (scheme.rateType === 'aboveFd')
    return <><b>{r}</b> <small>{t('common.aboveFd')}</small>{scheme.status === 'tbc' && !compact && <> <Tbc /></>}</>;
  return <><b>{r}</b> <small>{t('common.pa')}</small></>;
}

// Card for a deposit or loan scheme. kind: 'deposit' | 'loan'
export function SchemeCard({ scheme, kind }) {
  const { t, tx, lang } = useLang();
  const href = `#${kind}-${scheme.slug}`;
  const period = periodRange(scheme, lang);
  return (
    <article className={`scheme-card ${kind}${scheme.featured ? ' featured' : ''}`}>
      {scheme.featured && <span className="ribbon"><Star size={13} aria-hidden="true" /> {t('common.featured')}</span>}
      <div className="scheme-top">
        <span className="scheme-icon"><Icon name={scheme.icon} /></span>
        <div className="scheme-rate"><RateText scheme={scheme} compact /></div>
      </div>
      <h3><a href={href}>{tx(scheme.name)}</a></h3>
      <p>{tx(scheme.tagline || scheme.summary)}</p>
      {period && <p className="scheme-period">{t('common.period')}: <b>{period}</b></p>}
      {rateRange(scheme) == null && (
        <a className="btn btn-outline btn-sm scheme-call" href={`tel:${mainPhone.href}`}>
          <Phone size={16} aria-hidden="true" /> {t('btn.callForRates')}
        </a>
      )}
      <a className="scheme-link" href={href}>
        {t('btn.viewDetails')} <ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}
