import { Phone, MessageCircle, Calculator, Percent, CalendarRange } from 'lucide-react';
import PageBanner from './PageBanner';
import Button from './Button';
import Icon from './Icon';
import Tbc from './Tbc';
import { SchemeCard, RateText } from './Card';
import DailyCalc from '../calculators/DailyCalc';
import { useLang } from '../../lib/i18n';
import { periodRange, rateRange } from '../../lib/scheme';
import SloganBand from './SloganBand';
import { siteConfig } from '../../data/siteConfig';

// List of { icon, en, mr } items with icons (features, instructions)
function IconList({ items }) {
  const { tx } = useLang();
  return (
    <ul className="icon-list">
      {items.map((f) => (
        <li key={f.en}><span className="il-icon"><Icon name={f.icon} size={20} /></span>{tx(f)}</li>
      ))}
    </ul>
  );
}

// One template for every deposit and loan page. kind: 'deposit' | 'loan'
export default function SchemeDetail({ scheme, kind, all, groupName }) {
  const { t, tx, lang } = useLang();
  const isDep = kind === 'deposit';
  const period = periodRange(scheme, lang);
  const others = all
    .filter((s) => s.slug !== scheme.slug)
    .sort((a, b) => (b.category === scheme.category) - (a.category === scheme.category))
    .slice(0, 3);
  const isDaily = !!scheme.collection;
  const empty = !scheme.features.length && !scheme.purposes?.length && !isDaily;
  const calcHref = isDaily ? '#calc-daily' : !isDep && scheme.rateType !== 'aboveFd' ? `#emi-${scheme.slug}` : null;

  return (
    <>
      <PageBanner
        title={tx(scheme.name)}
        intro={tx(scheme.tagline || scheme.summary)}
        crumbs={[{ label: t(isDep ? 'nav.deposits' : 'nav.loans'), href: isDep ? '#deposits' : '#loans' }, { label: tx(scheme.name) }]}
      >
        {scheme.tagline2 && <p className="banner-tag2">{tx(scheme.tagline2)}</p>}
        <div className="highlight-boxes">
          <div className="hbox">
            <Percent size={22} aria-hidden="true" />
            <span>{t('common.interest')}{scheme.interestType === 'simple' && ` (${t('common.simple')})`}</span>
            <strong>{rateRange(scheme) == null ? <Tbc /> : <RateText scheme={scheme} />}</strong>
          </div>
          <div className="hbox">
            <CalendarRange size={22} aria-hidden="true" />
            <span>{t('common.period')}</span>
            <strong>{period ?? <Tbc />}{scheme.periodNote && <small> ({tx(scheme.periodNote)})</small>}</strong>
          </div>
          {groupName && (
            <div className="hbox">
              <Icon name={scheme.icon} size={22} />
              <span>{t('common.category')}</span>
              <strong>{groupName}</strong>
            </div>
          )}
        </div>
      </PageBanner>

      <section className="section">
        <div className="wrap detail">
          <div className="detail-main">
            {scheme.description && tx(scheme.description).map((d) => <p key={d} className="detail-lead">{d}</p>)}

            {scheme.purposes?.length > 0 && (
              <>
                <h2>{tx(scheme.purposesTitle) || t('common.purposes')}</h2>
                <ul className="chips">
                  {scheme.purposes.map((p) => (
                    <li key={p.en}><Icon name={p.icon} size={18} /> {tx(p)}</li>
                  ))}
                </ul>
              </>
            )}

            {scheme.features.length > 0 && (
              <>
                <h2>{scheme.featuresTitle ? tx(scheme.featuresTitle) : t('common.features')}</h2>
                <IconList items={scheme.features} />
              </>
            )}
            {scheme.slogans && <SloganBand slogans={scheme.slogans} />}

            {isDaily && (
              <>
                <h2>{t('nav.daily')}</h2>
                <DailyCalc />
              </>
            )}

            {scheme.closing && (
              <div className="about-closing">
                <strong>{tx(siteConfig.shortName)}</strong>
                <em>{tx(scheme.closing)}</em>
              </div>
            )}

            {empty && (
              <div className="tbc-box">
                <Tbc /> <p>{t('common.moreSoon')}</p>
              </div>
            )}
          </div>

          <aside className="detail-side">
            <div className="side-card">
              <span className="scheme-icon big"><Icon name={scheme.icon} size={30} /></span>
              <h2 className="h-xs">{t('cta.title')}</h2>
              <p className="side-note">{t('cta.text')}</p>
              {siteConfig.phones.map((p) => (
                <a key={p.href} className="side-phone" href={`tel:${p.href}`}>
                  <Phone size={18} aria-hidden="true" />
                  <span><small>{tx(p.label)}</small>{p.number}</span>
                </a>
              ))}
              <Button href="#contact" variant="secondary"><MessageCircle size={18} aria-hidden="true" /> {t('btn.contactApply')}</Button>
              {calcHref && (
                <Button href={calcHref} variant="outline">
                  <Calculator size={18} aria-hidden="true" /> {t(isDaily ? 'btn.checkDaily' : 'btn.checkEmi')}
                </Button>
              )}
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="section tint">
          <div className="wrap">
            <h2 className="h-sm">{t(isDep ? 'common.otherDeposits' : 'common.otherLoans')}</h2>
            <div className="card-grid">
              {others.map((s) => <SchemeCard key={s.slug} scheme={s} kind={kind} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
