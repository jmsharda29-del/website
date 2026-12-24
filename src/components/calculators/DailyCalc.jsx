import Field from './Field';
import { Phone } from 'lucide-react';
import { WhatsApp } from '../common/Icon';
import { siteConfig, mainPhone } from '../../data/siteConfig';
import Disclaimer from '../common/Disclaimer';
import { usePersist } from '../../lib/persist';
import { useLang } from '../../lib/i18n';
import { inr } from '../../lib/format';
import { dailyCollection } from '../../lib/scheme';
import { dailyScheme } from '../../data/deposits';

// Daily Collection calculator — rate and maximum period come from data/deposits.js
export default function DailyCalc() {
  const { t } = useLang();
  const rate = dailyScheme.rateMin;
  // No fixed period for the scheme: the calculator goes up to 10 years (3650 days)
  const maxDays = dailyScheme.periodMax ? 365 * dailyScheme.periodMax : 3650;
  const [daily, setDaily] = usePersist('daily.amount', dailyScheme.example.daily);
  const [days, setDays] = usePersist('daily.days', dailyScheme.example.days);

  const D = Number(daily) || 0, N = Number(days) || 0;
  const r = dailyCollection(D, N, rate);
  const share = r.maturity ? (r.deposited / r.maturity) * 100 : 100;

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field id="daily-amount" label={t('daily.inputAmount')} value={daily} onChange={setDaily} min={10} max={5000} step={10} prefix="₹" />
        <Field id="daily-days" label={t('daily.inputDays')} value={days} onChange={setDays} min={1} max={maxDays} step={1} />
        <p className="calc-rate-note">{t('daily.rateNote', { r: rate })}</p>
      </div>
      <div className="calc-result">
        <span className="calc-label">{t('daily.approxMaturity')}</span>
        <strong className="calc-big">{inr(r.maturity)}</strong>
        <div className="split" role="img" aria-label={`${t('daily.deposited')} ${share.toFixed(0)}%`}>
          <span style={{ width: share + '%' }} />
        </div>
        <dl>
          <div><dt><i className="dot p" />{t('daily.deposited')}</dt><dd>{inr(r.deposited)}</dd></div>
          <div><dt><i className="dot i" />{t('daily.approxInterest')}</dt><dd>{inr(r.interest)}</dd></div>
          <div className="sum"><dt>{t('daily.approxMaturity')}</dt><dd>{inr(r.maturity)}</dd></div>
        </dl>
        <Disclaimer light />
        <div className="calc-cta">
          <a className="btn btn-secondary" href={`tel:${mainPhone.href}`}><Phone size={18} aria-hidden="true" /> {t('btn.callToApply')}</a>
          <a className="btn btn-light" href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(t('wa.daily', { a: inr(daily), d: days }))}`} target="_blank" rel="noopener"><WhatsApp /> {t('btn.whatsappApply')}</a>
        </div>
      </div>
    </div>
  );
}
